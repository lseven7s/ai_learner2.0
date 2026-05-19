package com.ailearning.service;

import com.ailearning.dto.AiPlanRequest;

import java.util.Map;

public interface AiService {

    Map<String, Object> generateLearningPlan(AiPlanRequest request);

    Map<String, Object> chatWithAi(String message);
}
