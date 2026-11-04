package com.coral.core;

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
}
