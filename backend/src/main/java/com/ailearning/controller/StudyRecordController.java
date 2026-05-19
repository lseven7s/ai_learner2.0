package com.ailearning.controller;

import com.ailearning.common.Result;
import com.ailearning.entity.StudyRecord;
import com.ailearning.service.StudyRecordService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/records")
public class StudyRecordController {

    private final StudyRecordService studyRecordService;

    public StudyRecordController(StudyRecordService studyRecordService) {
        this.studyRecordService = studyRecordService;
    }

    @PostMapping
    public Result<StudyRecord> createRecord(Authentication authentication,
                                            @RequestBody StudyRecord record) {
        Long userId = (Long) authentication.getPrincipal();
        StudyRecord created = studyRecordService.createRecord(record, userId);
        return Result.success(created);
    }

    @GetMapping("/{id}")
    public Result<StudyRecord> getRecordById(@PathVariable Long id) {
        StudyRecord record = studyRecordService.getRecordById(id);
        return Result.success(record);
    }

    @GetMapping
    public Result<List<StudyRecord>> listRecords(Authentication authentication,
                                                  @RequestParam(required = false) Long planId) {
        Long userId = (Long) authentication.getPrincipal();
        if (planId != null) {
            List<StudyRecord> records = studyRecordService.listRecordsByPlanId(planId);
            return Result.success(records);
        }
        List<StudyRecord> records = studyRecordService.listRecordsByUserId(userId);
        return Result.success(records);
    }

    @GetMapping("/stats")
    public Result<Map<String, Object>> getStudyStats(Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        Map<String, Object> stats = studyRecordService.getStudyStats(userId);
        return Result.success(stats);
    }
}
