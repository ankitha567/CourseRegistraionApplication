package com.example.course_registraion.Repository;

// CourseRepository.java

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.course_registraion.model.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {}
