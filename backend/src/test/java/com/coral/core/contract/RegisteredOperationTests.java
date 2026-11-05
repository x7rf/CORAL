package com.coral.core.contract;

import java.time.Instant;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class RegisteredOperationTests {
    private final Instant created = Instant.parse("2026-11-05T09:00:00Z");
    private final OperationEnvelope original = new OperationEnvelope(1,
            UUID.randomUUID(), UUID.randomUUID(), UUID.randomUUID(), UUID.randomUUID(),
            UUID.randomUUID(), created, created.plusSeconds(60), "LOCAL_CHECK", "policy-v1");
    private final RegisteredOperation record = new RegisteredOperation(original, created);

    private OperationEnvelope changed(String field) {
        return new OperationEnvelope(1,
                field.equals("same-message") ? original.messageId() : UUID.randomUUID(),
                field.equals("logical") ? UUID.randomUUID() : original.logicalOperationId(),
                field.equals("correlation") ? UUID.randomUUID() : original.correlationId(),
                field.equals("tenant") ? UUID.randomUUID() : original.tenantId(),
                field.equals("project") ? UUID.randomUUID() : original.projectId(),
                created.plusSeconds(1),
                field.equals("deadline") ? created.plusSeconds(120) : original.deadline(),
                field.equals("kind") ? "OTHER_CHECK" : original.operationKind(),
                field.equals("policy") ? "policy-v2" : original.policyVersion());
    }

    @Test
    void preservesOriginalEvidenceAcrossConsistentDeliveries() {
        assertThat(record.checkDelivery(original, created.plusSeconds(1)))
                .isEqualTo(RegisteredOperation.DeliveryMatch.ORIGINAL_MESSAGE_REPLAY);
        assertThat(record.checkDelivery(changed("none"), created.plusSeconds(2)))
                .isEqualTo(RegisteredOperation.DeliveryMatch.CONSISTENT_MESSAGE);
        assertThat(record.original()).isSameAs(original);
        assertThat(record.registeredAt()).isEqualTo(created);
    }

    @Test
    void rejectsEveryChangedOperationBindingIncludingCrossTenantScope() {
        for (String field : new String[]{"logical", "correlation", "tenant", "project", "deadline", "kind", "policy"}) {
            assertThatThrownBy(() -> record.checkDelivery(changed(field), created.plusSeconds(2)))
                    .as(field).isInstanceOf(IllegalArgumentException.class)
                    .hasMessage("Delivery conflicts with registered operation");
        }
    }

    @Test
    void rejectsOriginalMessageIdentityWithChangedCreationTime() {
        assertThatThrownBy(() -> record.checkDelivery(changed("same-message"), created.plusSeconds(2)))
                .hasMessage("Original message identity reused with changed contents");
    }

    @Test
    void rejectsEarlyAndExpiredMessagesIncludingExactDeadline() {
        assertThatThrownBy(() -> record.checkDelivery(changed("none"), created))
                .hasMessageContaining("validity window");
        assertThatThrownBy(() -> new RegisteredOperation(original, created.minusNanos(1)))
                .hasMessageContaining("validity window");
        assertThatThrownBy(() -> new RegisteredOperation(original, original.deadline()))
                .hasMessageContaining("validity window");
        assertThatThrownBy(() -> record.checkDelivery(original, original.deadline()))
                .hasMessageContaining("validity window");
        assertThat(record.checkDelivery(original, original.deadline().minusNanos(1)))
                .isEqualTo(RegisteredOperation.DeliveryMatch.ORIGINAL_MESSAGE_REPLAY);
    }

    @Test
    void rejectsBackwardObservationTime() {
        var laterRegistration = new RegisteredOperation(original, created.plusSeconds(10));
        assertThatThrownBy(() -> laterRegistration.checkDelivery(original, created.plusSeconds(5)))
                .hasMessageContaining("predates");
        var earlierMessage = new OperationEnvelope(1, UUID.randomUUID(), original.logicalOperationId(),
                original.correlationId(), original.tenantId(), original.projectId(),
                created.minusSeconds(1), original.deadline(), original.operationKind(), original.policyVersion());
        assertThatThrownBy(() -> record.checkDelivery(earlierMessage, created.plusSeconds(1)))
                .hasMessageContaining("predates");
    }
}
