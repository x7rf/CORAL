package com.coral.core.operation;

import com.coral.core.contract.OperationEnvelope;
import com.coral.core.contract.RegisteredOperation;
import java.time.Clock;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

/** Synthetic local storage only. Deliberately package-private and not a Spring bean. */
final class LocalOperationStore {
    record Registration(RegisteredOperation operation, boolean created) { }

    private final Map<UUID, RegisteredOperation> records = new HashMap<>();
    private final int capacity;
    private final Clock clock;

    LocalOperationStore(int capacity, Clock clock) {
        if (capacity < 1 || capacity > 1024) {
            throw new IllegalArgumentException("Local operation capacity must be between 1 and 1024");
        }
        this.capacity = capacity;
        this.clock = Objects.requireNonNull(clock, "clock");
    }

    synchronized Registration register(OperationEnvelope envelope) {
        Objects.requireNonNull(envelope, "envelope");
        var now = clock.instant();
        var existing = records.get(envelope.logicalOperationId());
        if (existing != null) {
            existing.checkDelivery(envelope, now);
            return new Registration(existing, false);
        }
        var candidate = new RegisteredOperation(envelope, now);
        if (records.size() >= capacity) {
            throw new IllegalStateException("Local operation capacity exhausted");
        }
        records.put(envelope.logicalOperationId(), candidate);
        return new Registration(candidate, true);
    }

    // Scope arguments are internal filters, never proof of caller authorization.
    synchronized Optional<RegisteredOperation> find(UUID tenantId, UUID projectId, UUID operationId) {
        requireId(tenantId);
        requireId(projectId);
        requireId(operationId);
        var record = records.get(operationId);
        if (record == null || !record.original().tenantId().equals(tenantId)
                || !record.original().projectId().equals(projectId)) {
            return Optional.empty();
        }
        return Optional.of(record);
    }

    private static void requireId(UUID id) {
        if (id == null || (id.getMostSignificantBits() == 0 && id.getLeastSignificantBits() == 0)) {
            throw new IllegalArgumentException("Nonzero scope and operation identifiers are required");
        }
    }
}
