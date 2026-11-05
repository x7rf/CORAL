package com.coral.core.contract;

import java.time.Instant;
import java.util.Objects;

/** Immutable registration evidence. No authorization, persistence or execution. */
public record RegisteredOperation(OperationEnvelope original, Instant registeredAt) {
    public enum DeliveryMatch { ORIGINAL_MESSAGE_REPLAY, CONSISTENT_MESSAGE }

    public RegisteredOperation {
        Objects.requireNonNull(original, "original");
        Objects.requireNonNull(registeredAt, "registeredAt");
        requireLive(original, registeredAt);
    }

    /** Checks consistency only; a durable inbox must still check every message ID. */
    public DeliveryMatch checkDelivery(OperationEnvelope incoming, Instant receivedAt) {
        Objects.requireNonNull(incoming, "incoming");
        Objects.requireNonNull(receivedAt, "receivedAt");
        requireLive(incoming, receivedAt);
        if (receivedAt.isBefore(registeredAt)
                || incoming.createdAt().isBefore(original.createdAt())) {
            throw new IllegalArgumentException("Delivery predates operation registration history");
        }
        if (incoming.contractVersion() != original.contractVersion()
                || !incoming.logicalOperationId().equals(original.logicalOperationId())
                || !incoming.tenantId().equals(original.tenantId())
                || !incoming.projectId().equals(original.projectId())
                || !incoming.correlationId().equals(original.correlationId())
                || !incoming.operationKind().equals(original.operationKind())
                || !incoming.policyVersion().equals(original.policyVersion())
                || !incoming.deadline().equals(original.deadline())) {
            throw new IllegalArgumentException("Delivery conflicts with registered operation");
        }
        if (incoming.messageId().equals(original.messageId())) {
            if (!incoming.equals(original)) {
                throw new IllegalArgumentException("Original message identity reused with changed contents");
            }
            return DeliveryMatch.ORIGINAL_MESSAGE_REPLAY;
        }
        return DeliveryMatch.CONSISTENT_MESSAGE;
    }

    private static void requireLive(OperationEnvelope envelope, Instant now) {
        if (now.isBefore(envelope.createdAt()) || !now.isBefore(envelope.deadline())) {
            throw new IllegalArgumentException("Operation message is outside its validity window");
        }
    }
}
