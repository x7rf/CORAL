package com.coral.core;

import com.coral.core.bootstrap.LocalRuntimeConfiguration.RunMode;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class CoralCoreApplicationTests {
    @Test
    void startsWithoutProviderCredentialsOrDatabase() {
        new ApplicationContextRunner()
                .withUserConfiguration(CoralCoreApplication.class)
                .run(context -> {
                    assertThat(context).hasNotFailed();
                    assertThat(context).hasSingleBean(CoralCoreApplication.class);
                    assertThat(context).hasSingleBean(RunMode.class);
                    assertThat(context.getBean(RunMode.class)).isEqualTo(RunMode.LOCAL);
                    assertThat(context).doesNotHaveBean(javax.sql.DataSource.class);
                });
    }

    @Test
    void productTransportsAreAbsentFromClasspath() {
        for (String type : new String[] {
                "org.springframework.web.servlet.DispatcherServlet",
                "org.springframework.web.reactive.DispatcherHandler",
                "org.postgresql.Driver",
                "io.temporal.worker.WorkerFactory"
        }) {
            assertThatThrownBy(() -> Class.forName(type)).isInstanceOf(ClassNotFoundException.class);
        }
    }

    @Test
    void localEntrypointStartsAndCloses() {
        assertThatCode(() -> CoralCoreApplication.main(new String[] {
                "--spring.main.banner-mode=off"
        })).doesNotThrowAnyException();
    }

    @Test
    void rejectsNonLocalModeWithoutEchoingItsValue() {
        new ApplicationContextRunner()
                .withUserConfiguration(CoralCoreApplication.class)
                .withPropertyValues("coral.runtime.mode=unsupported-mode")
                .run(context -> {
                    assertThat(context).hasFailed();
                    assertThat(context.getStartupFailure())
                            .hasRootCauseMessage("CORAL local bootstrap accepts only the local runtime mode and profile");
                    assertThat(context.getStartupFailure().toString()).doesNotContain("unsupported-mode");
                });
    }

    @Test
    void rejectsProductionProfileEvenWithDefaultLocalMode() {
        new ApplicationContextRunner()
                .withUserConfiguration(CoralCoreApplication.class)
                .withPropertyValues("spring.profiles.active=prod")
                .run(context -> {
                    assertThat(context).hasFailed();
                    assertThat(context.getStartupFailure())
                            .hasRootCauseMessage("CORAL local bootstrap accepts only the local runtime mode and profile");
                });
    }

    @Test
    void acceptsExplicitLocalModeAndProfile() {
        new ApplicationContextRunner()
                .withUserConfiguration(CoralCoreApplication.class)
                .withPropertyValues("coral.runtime.mode=local", "spring.profiles.active=local")
                .run(context -> {
                    assertThat(context).hasNotFailed();
                    assertThat(context.getBean(RunMode.class)).isEqualTo(RunMode.LOCAL);
                });
    }
}
