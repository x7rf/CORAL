package com.coral.core.contract;

import java.time.Instant;
import java.util.UUID;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class OperationEnvelopeTests {
    private final UUID logicalId = UUID.randomUUID();
    private final UUID correlationId = UUID.randomUUID();
    private final UUID tenantId = UUID.randomUUID();
    private final UUID projectId = UUID.randomUUID();
    private final Instant created = Instant.parse("2026-11-05T09:00:00Z");
    private final Instant deadline = created.plusSeconds(60);

    private OperationEnvelope envelope(int version, UUID message, UUID tenant, Instant expires, String kind) {
        return new OperationEnvelope(version, message, logicalId, correlationId,
                tenant, projectId, created, expires, kind, "policy-v1");
    }

    @Test
    void retriesRetainLogicalIdentityButRequireDistinctMessageIdentity() {
        var first = envelope(1, UUID.randomUUID(), tenantId, deadline, "LOCAL_CHECK");
        var retried = envelope(1, UUID.randomUUID(), tenantId, deadline, "LOCAL_CHECK");
        assertThat(first.messageId()).isNotEqualTo(retried.messageId());
        assertThat(first.logicalOperationId()).isEqualTo(retried.logicalOperationId());
        assertThat(first.correlationId()).isEqualTo(retried.correlationId());
        assertThat(first.tenantId()).isEqualTo(retried.tenantId());
        assertThat(first.projectId()).isEqualTo(retried.projectId());
        assertThat(first.policyVersion()).isEqualTo("policy-v1");
    }

    @Test
    void unsupportedVersionFailsExplicitly() {
        assertThatThrownBy(() -> envelope(2, UUID.randomUUID(), tenantId, deadline, "LOCAL_CHECK"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Unsupported operation contract version");
    }

    @Test
    void rejectsMissingOrConfusedScopeAndMessageIdentity() {
        assertThatThrownBy(() -> envelope(1, UUID.randomUUID(), new UUID(0, 0), deadline, "LOCAL_CHECK"))
                .isInstanceOf(IllegalArgumentException.class).hasMessageContaining("tenantId");
        assertThatThrownBy(() -> envelope(1, logicalId, tenantId, deadline, "LOCAL_CHECK"))
                .isInstanceOf(IllegalArgumentException.class).hasMessageContaining("identities must differ");
    }

    @Test
    void rejectsExpiredOrMalformedOperationMetadata() {
        assertThatThrownBy(() -> envelope(1, UUID.randomUUID(), tenantId, created, "LOCAL_CHECK"))
                .isInstanceOf(IllegalArgumentException.class).hasMessageContaining("deadline");
        assertThatThrownBy(() -> envelope(1, UUID.randomUUID(), tenantId, deadline, "LOCAL_CHECK\nsecret"))
                .isInstanceOf(IllegalArgumentException.class).hasMessage("Invalid operation kind");
    }
}
