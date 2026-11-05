package com.coral.core.bootstrap;

import java.util.Arrays;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;

/** The only startup mode qualified by the local foundation package. */
@Configuration(proxyBeanMethods = false)
public class LocalRuntimeConfiguration {
    public enum RunMode { LOCAL }

    @Bean
    RunMode localRunMode(Environment environment) {
        String requestedMode = environment.getProperty("coral.runtime.mode", "local");
        String declaredProfiles = environment.getProperty("spring.profiles.active", "");
        boolean localProfileOnly = declaredProfiles.isBlank()
                || Arrays.stream(declaredProfiles.split(","))
                    .map(String::trim)
                    .allMatch("local"::equals);
        boolean activeProfilesLocal = Arrays.stream(environment.getActiveProfiles())
                .allMatch("local"::equals);
        if (!"local".equals(requestedMode) || !localProfileOnly || !activeProfilesLocal) {
            throw new IllegalStateException("CORAL local bootstrap accepts only the local runtime mode and profile");
        }
        return RunMode.LOCAL;
    }
}
