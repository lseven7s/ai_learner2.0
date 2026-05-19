package com.ailearning.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AiPlanRequest {

    @NotBlank(message = "学科不能为空")
    private String subject;

    @NotBlank(message = "学习时长不能为空")
    private String duration;

    private String level;

    private String goals;
}
