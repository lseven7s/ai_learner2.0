package com.ailearning.service;

import com.ailearning.entity.Course;

import java.util.List;

public interface CourseService {

    Course createCourse(Course course, Long userId);

    Course updateCourse(Long id, Course course, Long userId);

    void deleteCourse(Long id, Long userId);

    Course getCourseById(Long id);

    List<Course> listCoursesByUserId(Long userId);
}
