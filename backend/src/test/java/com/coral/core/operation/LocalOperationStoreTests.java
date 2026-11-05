package com.coral.core.operation;

import com.coral.core.CoralCoreApplication;
import com.coral.core.contract.OperationEnvelope;
import java.lang.reflect.Modifier;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import java.util.stream.IntStream;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class LocalOperationStoreTests {
    private final Instant created = Instant.parse("2026-11-05T09:00:00Z");
    private final AtomicReference<Instant> now = new AtomicReference<>(created);
    private final Clock clock = new Clock() {
        public ZoneId getZone() { return ZoneOffset.UTC; }
        public Clock withZone(ZoneId zone) { return Clock.fixed(instant(), zone); }
        public Instant instant() { return now.get(); }
    };
    private final OperationEnvelope original = envelope(UUID.randomUUID(), UUID.randomUUID(), UUID.randomUUID());

    private OperationEnvelope envelope(UUID operation, UUID tenant, UUID project) {
        return new OperationEnvelope(1, UUID.randomUUID(), operation, UUID.randomUUID(), tenant,
                project, created, created.plusSeconds(60), "LOCAL_CHECK", "policy-v1");
    }

    private OperationEnvelope delivery(String policy) {
        return new OperationEnvelope(1, UUID.randomUUID(), original.logicalOperationId(),
                original.correlationId(), original.tenantId(), original.projectId(), created,
                original.deadline(), original.operationKind(), policy);
    }

    private OperationEnvelope rescope(UUID tenant, UUID project) {
        return new OperationEnvelope(1, UUID.randomUUID(), original.logicalOperationId(),
                original.correlationId(), tenant, project, created, original.deadline(),
                original.operationKind(), original.policyVersion());
    }

    @Test
    void consistentMessagesReturnTheOriginalRecordWithoutRewritingEvidence() {
        var store = new LocalOperationStore(1, clock);
        var first = store.register(original);
        now.set(created.plusSeconds(1));
        assertThat(first.created()).isTrue();
        assertThat(store.register(original)).isEqualTo(new LocalOperationStore.Registration(first.operation(), false));
        assertThat(store.register(delivery("policy-v1")).operation()).isSameAs(first.operation());
        assertThat(first.operation().registeredAt()).isEqualTo(created);
    }

    @Test
    void lookupsRequireBothTenantAndProjectAndDoNotRevealOtherScopes() {
        var store = new LocalOperationStore(2, clock);
        var first = store.register(original).operation();
        var other = envelope(UUID.randomUUID(), UUID.randomUUID(), UUID.randomUUID());
        store.register(other);
        assertThat(store.find(original.tenantId(), original.projectId(), original.logicalOperationId())).containsSame(first);
        assertThat(store.find(other.tenantId(), original.projectId(), original.logicalOperationId())).isEmpty();
        assertThat(store.find(original.tenantId(), other.projectId(), original.logicalOperationId())).isEmpty();
        assertThat(store.find(original.tenantId(), original.projectId(), other.logicalOperationId())).isEmpty();
        assertThat(store.find(original.tenantId(), original.projectId(), UUID.randomUUID())).isEmpty();
    }

    @Test
    void conflictsCannotOverwriteOrRebindAnOperation() {
        var store = new LocalOperationStore(1, clock);
        var first = store.register(original).operation();
        for (var conflict : List.of(delivery("policy-v2"),
                rescope(UUID.randomUUID(), original.projectId()),
                rescope(original.tenantId(), UUID.randomUUID()))) {
            assertThatThrownBy(() -> store.register(conflict)).isInstanceOf(IllegalArgumentException.class)
                    .hasMessage("Delivery conflicts with registered operation");
        }
        assertThat(store.find(original.tenantId(), original.projectId(), original.logicalOperationId())).containsSame(first);
    }

    @Test
    void rejectsFutureAndExpiredWorkWithoutReservingOrEvictingIdentity() {
        var store = new LocalOperationStore(1, clock);
        now.set(created.minusNanos(1));
        assertThatThrownBy(() -> store.register(original)).hasMessageContaining("validity window");
        now.set(original.deadline());
        assertThatThrownBy(() -> store.register(original)).hasMessageContaining("validity window");
        now.set(created);
        var first = store.register(original).operation();
        now.set(original.deadline());
        assertThatThrownBy(() -> store.register(original)).hasMessageContaining("validity window");
        assertThat(store.find(original.tenantId(), original.projectId(), original.logicalOperationId())).containsSame(first);
    }

    @Test
    void capacityFailurePreservesExistingRecordsAndConsistentLookups() {
        var store = new LocalOperationStore(1, clock);
        var first = store.register(original).operation();
        var another = envelope(UUID.randomUUID(), original.tenantId(), original.projectId());
        assertThatThrownBy(() -> store.register(another)).hasMessage("Local operation capacity exhausted");
        assertThat(store.find(another.tenantId(), another.projectId(), another.logicalOperationId())).isEmpty();
        assertThat(store.register(original).operation()).isSameAs(first);
    }

    @Test
    void identicalConcurrentRegistrationsHaveExactlyOneCreator() throws Exception {
        var store = new LocalOperationStore(1, clock);
        var outcomes = race(IntStream.range(0, 8)
                .<Callable<LocalOperationStore.Registration>>mapToObj(i -> () -> store.register(original)).toList());
        assertThat(outcomes).allMatch(LocalOperationStore.Registration.class::isInstance);
        var registrations = outcomes.stream().map(LocalOperationStore.Registration.class::cast).toList();
        assertThat(registrations.stream().filter(LocalOperationStore.Registration::created)).hasSize(1);
        registrations.forEach(r -> assertThat(r.operation()).isSameAs(registrations.getFirst().operation()));
    }

    @Test
    void conflictingConcurrentRegistrationsHaveOneWinnerAndNoOverwrite() throws Exception {
        var store = new LocalOperationStore(1, clock);
        var messages = IntStream.range(0, 8).mapToObj(i -> delivery("policy-v" + i)).toList();
        var outcomes = race(messages.stream().<Callable<LocalOperationStore.Registration>>map(e -> () -> store.register(e)).toList());
        assertThat(outcomes.stream().filter(LocalOperationStore.Registration.class::isInstance)).hasSize(1);
        assertThat(outcomes.stream().filter(IllegalArgumentException.class::isInstance)).hasSize(7);
        var winner = outcomes.stream().filter(LocalOperationStore.Registration.class::isInstance)
                .map(LocalOperationStore.Registration.class::cast).findFirst().orElseThrow();
        assertThat(winner.created()).isTrue();
        assertThat(store.find(original.tenantId(), original.projectId(), original.logicalOperationId())).containsSame(winner.operation());
    }

    @Test
    void concurrentDifferentKeysCannotExceedCapacity() throws Exception {
        var store = new LocalOperationStore(1, clock);
        var messages = IntStream.range(0, 8).mapToObj(i -> envelope(UUID.randomUUID(), original.tenantId(), original.projectId())).toList();
        var outcomes = race(messages.stream().<Callable<LocalOperationStore.Registration>>map(e -> () -> store.register(e)).toList());
        assertThat(outcomes.stream().filter(LocalOperationStore.Registration.class::isInstance)).hasSize(1);
        assertThat(outcomes.stream().filter(IllegalStateException.class::isInstance)).hasSize(7);
        assertThat(messages.stream().filter(e -> store.find(e.tenantId(), e.projectId(), e.logicalOperationId()).isPresent())).hasSize(1);
    }

    @Test
    void invalidConfigurationAndScopeFailClosed() {
        assertThatThrownBy(() -> new LocalOperationStore(0, clock)).isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> new LocalOperationStore(1025, clock)).isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> new LocalOperationStore(1, null)).isInstanceOf(NullPointerException.class);
        var store = new LocalOperationStore(1, clock);
        assertThatThrownBy(() -> store.register(null)).isInstanceOf(NullPointerException.class);
        assertThatThrownBy(() -> store.find(null, original.projectId(), original.logicalOperationId())).isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> store.find(original.tenantId(), new UUID(0, 0), original.logicalOperationId())).isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    void storeIsNotPublicOrActivatedByBootstrap() {
        assertThat(Modifier.isPublic(LocalOperationStore.class.getModifiers())).isFalse();
        new ApplicationContextRunner().withUserConfiguration(CoralCoreApplication.class).run(context -> {
            assertThat(context).hasNotFailed();
            assertThat(context).doesNotHaveBean(LocalOperationStore.class);
        });
    }

    private List<Object> race(List<Callable<LocalOperationStore.Registration>> tasks) throws Exception {
        var pool = Executors.newFixedThreadPool(tasks.size());
        var ready = new CountDownLatch(tasks.size());
        var start = new CountDownLatch(1);
        try {
            var futures = new ArrayList<Future<Object>>();
            for (var task : tasks) {
                futures.add(pool.submit(() -> {
                    ready.countDown();
                    if (!start.await(5, TimeUnit.SECONDS)) throw new AssertionError("Race start timed out");
                    try { return task.call(); }
                    catch (IllegalArgumentException | IllegalStateException rejected) { return rejected; }
                }));
            }
            assertThat(ready.await(5, TimeUnit.SECONDS)).isTrue();
            start.countDown();
            var results = new ArrayList<Object>();
            for (var future : futures) results.add(future.get(5, TimeUnit.SECONDS));
            return results;
        } finally {
            start.countDown();
            pool.shutdownNow();
            assertThat(pool.awaitTermination(5, TimeUnit.SECONDS)).isTrue();
        }
    }
}
