package com.ailearning.controller;

import com.ailearning.common.Result;
import com.ailearning.dto.AiPlanRequest;
import com.ailearning.dto.LearningPlanRequest;
import com.ailearning.entity.LearningPlan;
import com.ailearning.service.LearningPlanService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/plans")
public class LearningPlanController {

    private final LearningPlanService learningPlanService;

    public LearningPlanController(LearningPlanService learningPlanService) {
        this.learningPlanService = learningPlanService;
    }

    @PostMapping
    public Result<LearningPlan> createPlan(Authentication authentication,
                                           @Valid @RequestBody LearningPlanRequest request) {
        Long userId = (Long) authentication.getPrincipal();
        LearningPlan plan = learningPlanService.createPlan(request, userId);
        return Result.success(plan);
    }

    @PutMapping("/{id}")
    public Result<LearningPlan> updatePlan(Authentication authentication,
                                           @PathVariable Long id,
                                           @Valid @RequestBody LearningPlanRequest request) {
        Long userId = (Long) authentication.getPrincipal();
        LearningPlan plan = learningPlanService.updatePlan(id, request, userId);
        return Result.success(plan);
    }

    @DeleteMapping("/{id}")
    public Result<Void> deletePlan(Authentication authentication, @PathVariable Long id) {
        Long userId = (Long) authentication.getPrincipal();
        learningPlanService.deletePlan(id, userId);
        return Result.success();
    }

    @GetMapping("/{id}")
    public Result<LearningPlan> getPlanById(@PathVariable Long id) {
        LearningPlan plan = learningPlanService.getPlanById(id);
        return Result.success(plan);
    }

    @GetMapping
    public Result<List<LearningPlan>> listPlans(Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        List<LearningPlan> plans = learningPlanService.listPlansByUserId(userId);
        return Result.success(plans);
    }

    @PostMapping("/generate")
    public Result<Map<String, Object>> generateAiPlan(@Valid @RequestBody AiPlanRequest request) {
        Map<String, Object> plan = learningPlanService.generateAiPlan(request);
        return Result.success(plan);
    }
}
