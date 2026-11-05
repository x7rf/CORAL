package com.coral.core.contract;

import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

/**
 * Local contract shape only. Authentication, serialization, durable delivery and
 * idempotency belong to later packages; callers must never trust client scope IDs.
 */
public record OperationEnvelope(
        int contractVersion,
        UUID messageId,
        UUID logicalOperationId,
        UUID correlationId,
        UUID tenantId,
        UUID projectId,
        Instant createdAt,
        Instant deadline,
        String operationKind,
        String policyVersion) {

    public static final int CURRENT_VERSION = 1;
    private static final UUID NIL = new UUID(0L, 0L);

    public OperationEnvelope {
        if (contractVersion != CURRENT_VERSION) {
            throw new IllegalArgumentException("Unsupported operation contract version");
        }
        requireId(messageId, "messageId");
        requireId(logicalOperationId, "logicalOperationId");
        requireId(correlationId, "correlationId");
        requireId(tenantId, "tenantId");
        requireId(projectId, "projectId");
        if (messageId.equals(logicalOperationId)) {
            throw new IllegalArgumentException("Message and logical operation identities must differ");
        }
        Objects.requireNonNull(createdAt, "createdAt");
        Objects.requireNonNull(deadline, "deadline");
        if (!deadline.isAfter(createdAt)) {
            throw new IllegalArgumentException("Operation deadline must follow creation time");
        }
        if (operationKind == null || !operationKind.matches("[A-Z][A-Z0-9_]{0,63}")) {
            throw new IllegalArgumentException("Invalid operation kind");
        }
        if (policyVersion == null || !policyVersion.matches("[A-Za-z0-9][A-Za-z0-9._-]{0,63}")) {
            throw new IllegalArgumentException("Invalid policy version reference");
        }
    }

    private static void requireId(UUID value, String field) {
        if (value == null || NIL.equals(value)) {
            throw new IllegalArgumentException("Missing or invalid " + field);
        }
    }
}
