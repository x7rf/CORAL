package com.coral.core;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.WebApplicationType;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/** Local bootstrap only. Product interfaces require subsequent reviewed tasks. */
@SpringBootApplication
public class CoralCoreApplication {
    public static void main(String[] args) {
        SpringApplication application = new SpringApplication(CoralCoreApplication.class);
        application.setWebApplicationType(WebApplicationType.NONE);
        try (var context = application.run(args)) {
            // Validate wiring, then close deterministically; no background product work.
        }
    }
}
