package com.ailearning.service.impl;

import com.ailearning.common.ResultCode;
import com.ailearning.entity.Course;
import com.ailearning.exception.BusinessException;
import com.ailearning.mapper.CourseMapper;
import com.ailearning.service.CourseService;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseServiceImpl implements CourseService {

    private final CourseMapper courseMapper;

    public CourseServiceImpl(CourseMapper courseMapper) {
        this.courseMapper = courseMapper;
    }

    @Override
    public Course createCourse(Course course, Long userId) {
        course.setUserId(userId);
        if (course.getStatus() == null) {
            course.setStatus("WANT_TO_LEARN");
        }
        courseMapper.insert(course);
        return course;
    }

    @Override
    public Course updateCourse(Long id, Course course, Long userId) {
        Course existing = courseMapper.selectById(id);
        if (existing == null) {
            throw new BusinessException(ResultCode.NOT_FOUND);
        }
        if (!existing.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.FORBIDDEN);
        }
        if (course.getTitle() != null) {
            existing.setTitle(course.getTitle());
        }
        if (course.getDescription() != null) {
            existing.setDescription(course.getDescription());
        }
        if (course.getCategory() != null) {
            existing.setCategory(course.getCategory());
        }
        if (course.getCoverUrl() != null) {
            existing.setCoverUrl(course.getCoverUrl());
        }
        if (course.getResourceUrl() != null) {
            existing.setResourceUrl(course.getResourceUrl());
        }
        if (course.getStatus() != null) {
            existing.setStatus(course.getStatus());
        }
        courseMapper.updateById(existing);
        return existing;
    }

    @Override
    public void deleteCourse(Long id, Long userId) {
        Course existing = courseMapper.selectById(id);
        if (existing == null) {
            throw new BusinessException(ResultCode.NOT_FOUND);
        }
        if (!existing.getUserId().equals(userId)) {
            throw new BusinessException(ResultCode.FORBIDDEN);
        }
        courseMapper.deleteById(id);
    }

    @Override
    public Course getCourseById(Long id) {
        Course course = courseMapper.selectById(id);
        if (course == null) {
            throw new BusinessException(ResultCode.NOT_FOUND);
        }
        return course;
    }

    @Override
    public List<Course> listCoursesByUserId(Long userId) {
        LambdaQueryWrapper<Course> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Course::getUserId, userId)
                .orderByDesc(Course::getCreateTime);
        return courseMapper.selectList(wrapper);
    }
}
