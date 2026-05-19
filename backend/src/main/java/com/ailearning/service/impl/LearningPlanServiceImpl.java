package com.ailearning.service.impl;

import com.ailearning.common.ResultCode;
import com.ailearning.dto.AiPlanRequest;
import com.ailearning.dto.LearningPlanRequest;
import com.ailearning.entity.LearningPlan;
import com.ailearning.exception.BusinessException;
import com.ailearning.mapper.LearningPlanMapper;
import com.ailearning.service.LearningPlanService;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
public class LearningPlanServiceImpl implements LearningPlanService {

    private final LearningPlanMapper learningPlanMapper;

    public LearningPlanServiceImpl(LearningPlanMapper learningPlanMapper) {
        this.learningPlanMapper = learningPlanMapper;
    }

    @Override
    public LearningPlan createPlan(LearningPlanRequest request, Long userId) {
        LearningPlan plan = new LearningPlan();
        plan.setUserId(userId);
        plan.setTitle(request.getTitle());
        plan.setDescription(request.getDescription());
        plan.setStartDate(request.getStartDate());
        plan.setEndDate(request.getEndDate());
        plan.setStatus(request.getStatus() != null ? request.getStatus() : "DRAFT");
        plan.setAiGenerated(false);
        learningPlanMapper.insert(plan);
        return plan;
    }

    @Override
    public LearningPlan updatePlan(Long id, LearningPlanRequest request, Long userId) {
        LearningPlan plan = learningPlanMapper.selectById(id);
        if (plan == null) {
            throw new BusinessException(ResultCode.NOT_FOUND);
        }
        if (!plan.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.FORBIDDEN);
        }
        if (request.getTitle() != null) {
            plan.setTitle(request.getTitle());
        }
        if (request.getDescription() != null) {
            plan.setDescription(request.getDescription());
        }
        if (request.getStartDate() != null) {
            plan.setStartDate(request.getStartDate());
        }
        if (request.getEndDate() != null) {
            plan.setEndDate(request.getEndDate());
        }
        if (request.getStatus() != null) {
            plan.setStatus(request.getStatus());
        }
        learningPlanMapper.updateById(plan);
        return plan;
    }

    @Override
    public void deletePlan(Long id, Long userId) {
        LearningPlan plan = learningPlanMapper.selectById(id);
        if (plan == null) {
            throw new BusinessException(ResultCode.NOT_FOUND);
        }
        if (!plan.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.FORBIDDEN);
        }
        learningPlanMapper.deleteById(id);
    }

    @Override
    public LearningPlan getPlanById(Long id) {
        LearningPlan plan = learningPlanMapper.selectById(id);
        if (plan == null) {
            throw new BusinessException(ResultCode.NOT_FOUND);
        }
        return plan;
    }

    @Override
    public List<LearningPlan> listPlansByUserId(Long userId) {
        LambdaQueryWrapper<LearningPlan> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(LearningPlan::getUserId, userId)
                .orderByDesc(LearningPlan::getCreateTime);
        return learningPlanMapper.selectList(wrapper);
    }

    @Override
    public Map<String, Object> generateAiPlan(AiPlanRequest request) {
        Map<String, Object> result = new HashMap<>();
        result.put("subject", request.getSubject());
        result.put("duration", request.getDuration());
        result.put("level", request.getLevel());

        List<Map<String, Object>> phases = new ArrayList<>();

        Map<String, Object> phase1 = new HashMap<>();
        phase1.put("name", "基础阶段");
        phase1.put("duration", "第1-2周");
        phase1.put("tasks", List.of(
                "了解" + request.getSubject() + "的基本概念",
                "学习核心术语和框架",
                "完成入门练习"
        ));
        phases.add(phase1);

        Map<String, Object> phase2 = new HashMap<>();
        phase2.put("name", "进阶阶段");
        phase2.put("duration", "第3-4周");
        phase2.put("tasks", List.of(
                "深入学习" + request.getSubject() + "的核心技术",
                "完成实战项目练习",
                "总结学习笔记"
        ));
        phases.add(phase2);

        Map<String, Object> phase3 = new HashMap<>();
        phase3.put("name", "实战阶段");
        phase3.put("duration", "第5-6周");
        phase3.put("tasks", List.of(
                "独立完成综合项目",
                "复习巩固知识点",
                "输出学习成果"
        ));
        phases.add(phase3);

        result.put("phases", phases);
        result.put("generatedAt", LocalDate.now().toString());
        return result;
    }
}
