package com.ailearning.service.impl;

import com.ailearning.dto.AiPlanRequest;
import com.ailearning.service.AiService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
public class AiServiceImpl implements AiService {

    @Override
    public Map<String, Object> generateLearningPlan(AiPlanRequest request) {
        Map<String, Object> result = new HashMap<>();
        result.put("subject", request.getSubject());
        result.put("duration", request.getDuration());
        result.put("level", request.getLevel());
        result.put("goals", request.getGoals());

        List<Map<String, Object>> phases = new ArrayList<>();

        Map<String, Object> phase1 = new HashMap<>();
        phase1.put("name", "基础入门");
        phase1.put("week", "1-2");
        phase1.put("description", "掌握" + request.getSubject() + "的基础知识");
        phase1.put("dailyTasks", List.of(
                "阅读官方文档30分钟",
                "完成基础练习题",
                "整理学习笔记"
        ));
        phases.add(phase1);

        Map<String, Object> phase2 = new HashMap<>();
        phase2.put("name", "技能提升");
        phase2.put("week", "3-4");
        phase2.put("description", "深入学习" + request.getSubject() + "的核心技能");
        phase2.put("dailyTasks", List.of(
                "学习进阶教程",
                "完成实战项目",
                "参与社区讨论"
        ));
        phases.add(phase2);

        Map<String, Object> phase3 = new HashMap<>();
        phase3.put("name", "综合实战");
        phase3.put("week", "5-6");
        phase3.put("description", "通过项目实践巩固" + request.getSubject() + "知识");
        phase3.put("dailyTasks", List.of(
                "独立完成综合项目",
                "代码审查与优化",
                "输出技术博客"
        ));
        phases.add(phase3);

        result.put("phases", phases);
        result.put("generatedAt", LocalDate.now().toString());
        result.put("tip", "此为AI模拟生成，接入真实AI接口后将提供个性化学习计划");
        return result;
    }

    @Override
    public Map<String, Object> chatWithAi(String message) {
        Map<String, Object> result = new HashMap<>();
        result.put("message", message);
        result.put("reply", "你好！我是AI学习助手。当前为模拟回复，接入真实AI接口后将提供智能对话功能。");
        result.put("timestamp", LocalDate.now().toString());
        return result;
    }
}
