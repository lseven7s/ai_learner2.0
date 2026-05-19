package com.ailearning.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDate;

@Data
public class LearningPlanRequest {

    @NotBlank(message = "标题不能为空")
    private String title;

    private String description;

    private LocalDate startDate;

    private LocalDate endDate;

    private String status;
}
