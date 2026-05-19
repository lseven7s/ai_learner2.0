package com.ailearning.service.impl;

import com.ailearning.entity.StudyRecord;
import com.ailearning.mapper.StudyRecordMapper;
import com.ailearning.service.StudyRecordService;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class StudyRecordServiceImpl implements StudyRecordService {

    private final StudyRecordMapper studyRecordMapper;

    public StudyRecordServiceImpl(StudyRecordMapper studyRecordMapper) {
        this.studyRecordMapper = studyRecordMapper;
    }

    @Override
    public StudyRecord createRecord(StudyRecord record, Long userId) {
        record.setUserId(userId);
        studyRecordMapper.insert(record);
        return record;
    }

    @Override
    public StudyRecord getRecordById(Long id) {
        return studyRecordMapper.selectById(id);
    }

    @Override
    public List<StudyRecord> listRecordsByUserId(Long userId) {
        LambdaQueryWrapper<StudyRecord> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(StudyRecord::getUserId, userId)
                .orderByDesc(StudyRecord::getStudyDate);
        return studyRecordMapper.selectList(wrapper);
    }

    @Override
    public List<StudyRecord> listRecordsByPlanId(Long planId) {
        LambdaQueryWrapper<StudyRecord> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(StudyRecord::getPlanId, planId)
                .orderByDesc(StudyRecord::getStudyDate);
        return studyRecordMapper.selectList(wrapper);
    }

    @Override
    public Map<String, Object> getStudyStats(Long userId) {
        LambdaQueryWrapper<StudyRecord> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(StudyRecord::getUserId, userId);
        List<StudyRecord> records = studyRecordMapper.selectList(wrapper);

        int totalMinutes = records.stream()
                .mapToInt(r -> r.getDurationMinutes() != null ? r.getDurationMinutes() : 0)
                .sum();

        long totalDays = records.stream()
                .map(StudyRecord::getStudyDate)
                .distinct()
                .count();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalMinutes", totalMinutes);
        stats.put("totalHours", totalMinutes / 60.0);
        stats.put("totalDays", totalDays);
        stats.put("totalRecords", records.size());
        stats.put("averageMinutesPerDay", totalDays > 0 ? totalMinutes / totalDays : 0);
        return stats;
    }
}
