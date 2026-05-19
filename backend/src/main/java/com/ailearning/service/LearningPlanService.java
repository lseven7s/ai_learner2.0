package com.ailearning.service;

import com.ailearning.dto.AiPlanRequest;
import com.ailearning.dto.LearningPlanRequest;
import com.ailearning.entity.LearningPlan;

import java.util.List;
import java.util.Map;

public interface LearningPlanService {

    LearningPlan createPlan(LearningPlanRequest request, Long userId);

    LearningPlan updatePlan(Long id, LearningPlanRequest request, Long userId);

    void deletePlan(Long id, Long userId);

    LearningPlan getPlanById(Long id);

    List<LearningPlan> listPlansByUserId(Long userId);

    Map<String, Object> generateAiPlan(AiPlanRequest request);
}
