package com.ailearning.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.time.LocalDate;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("study_record")
public class StudyRecord extends BaseEntity {

    private Long userId;

    private Long planId;

    private Long courseId;

    private LocalDate studyDate;

    private Integer durationMinutes;

    private String content;

    private String mood;
}
