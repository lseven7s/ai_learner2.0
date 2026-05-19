package com.ailearning.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("course")
public class Course extends BaseEntity {

    private Long userId;

    private String title;

    private String description;

    private String category;

    private String coverUrl;

    private String resourceUrl;

    private String status;
}
