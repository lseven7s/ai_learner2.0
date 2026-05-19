package com.ailearning.controller;

import com.ailearning.common.Result;
import com.ailearning.entity.Course;
import com.ailearning.service.CourseService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @PostMapping
    public Result<Course> createCourse(Authentication authentication, @RequestBody Course course) {
        Long userId = (Long) authentication.getPrincipal();
        Course created = courseService.createCourse(course, userId);
        return Result.success(created);
    }

    @PutMapping("/{id}")
    public Result<Course> updateCourse(Authentication authentication,
                                       @PathVariable Long id,
                                       @RequestBody Course course) {
        Long userId = (Long) authentication.getPrincipal();
        Course updated = courseService.updateCourse(id, course, userId);
        return Result.success(updated);
    }

    @DeleteMapping("/{id}")
    public Result<Void> deleteCourse(Authentication authentication, @PathVariable Long id) {
        Long userId = (Long) authentication.getPrincipal();
        courseService.deleteCourse(id, userId);
        return Result.success();
    }

    @GetMapping("/{id}")
    public Result<Course> getCourseById(@PathVariable Long id) {
        Course course = courseService.getCourseById(id);
        return Result.success(course);
    }

    @GetMapping
    public Result<List<Course>> listCourses(Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        List<Course> courses = courseService.listCoursesByUserId(userId);
        return Result.success(courses);
    }
}
