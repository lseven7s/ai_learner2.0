package com.ailearning.service;

import com.ailearning.entity.StudyRecord;

import java.util.List;
import java.util.Map;

public interface StudyRecordService {

    StudyRecord createRecord(StudyRecord record, Long userId);

    StudyRecord getRecordById(Long id);

    List<StudyRecord> listRecordsByUserId(Long userId);

    List<StudyRecord> listRecordsByPlanId(Long planId);

    Map<String, Object> getStudyStats(Long userId);
}
