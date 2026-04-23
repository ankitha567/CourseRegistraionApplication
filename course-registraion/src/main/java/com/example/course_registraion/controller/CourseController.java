package com.example.course_registraion.controller;



import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.course_registraion.model.Course;
import com.example.course_registraion.model.CourseRegistry;
import com.example.course_registraion.services.CourseService;


@CrossOrigin(origins = "*")   // <-- allow all origins for testing






@RestController
@RequestMapping("/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping
    public List<Course> getCourses() {
        return courseService.getAllCourses();
    }

    @PostMapping
    public Course addCourse(@RequestBody Course course) {
        return courseService.addCourse(course);
    }

    @GetMapping("/registrations")
    public List<CourseRegistry> getRegistrations() {
        return courseService.getAllRegistrations();
    }

    @PostMapping("/register")
    public CourseRegistry registerStudent(@RequestBody CourseRegistry registry) {
        return courseService.registerStudent(registry);
    }
}
