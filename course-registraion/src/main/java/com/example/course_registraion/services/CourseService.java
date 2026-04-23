package com.example.course_registraion.services;


import org.springframework.stereotype.Service;

import com.example.course_registraion.Repository.CourseRepository;
import com.example.course_registraion.Repository.CourseRegistryRepository;
import com.example.course_registraion.model.Course;
import com.example.course_registraion.model.CourseRegistry;

import java.util.List;

@Service
public class CourseService {
    private final CourseRepository courseRepository;
    private final CourseRegistryRepository registryRepository;

    public CourseService(CourseRepository courseRepository, CourseRegistryRepository registryRepository) {
        this.courseRepository = courseRepository;
        this.registryRepository = registryRepository;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course addCourse(Course course) {
        return courseRepository.save(course);
    }

    public List<CourseRegistry> getAllRegistrations() {
        return registryRepository.findAll();
    }

    public CourseRegistry registerStudent(CourseRegistry registry) {
        return registryRepository.save(registry);
    }
}
