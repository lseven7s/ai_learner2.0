package com.ailearning;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class AiLearningHelperApplication {

    public static void main(String[] args) {
        SpringApplication.run(AiLearningHelperApplication.class, args);
    }
}
