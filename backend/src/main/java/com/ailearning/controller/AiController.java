package com.ailearning.controller;

import com.ailearning.common.Result;
import com.ailearning.dto.AiPlanRequest;
import com.ailearning.service.AiService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final AiService aiService;

    public AiController(AiService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/plan")
    public Result<Map<String, Object>> generatePlan(@Valid @RequestBody AiPlanRequest request) {
        Map<String, Object> plan = aiService.generateLearningPlan(request);
        return Result.success(plan);
    }

    @PostMapping("/chat")
    public Result<Map<String, Object>> chat(@RequestBody Map<String, String> body) {
        String message = body.get("message");
        Map<String, Object> reply = aiService.chatWithAi(message);
        return Result.success(reply);
    }
}
