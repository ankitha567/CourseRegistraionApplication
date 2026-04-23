package com.example.course_registraion.Repository;

// CourseRegistryRepository.java



import org.springframework.data.jpa.repository.JpaRepository;

import com.example.course_registraion.model.CourseRegistry;

public interface CourseRegistryRepository extends JpaRepository<CourseRegistry, Long> {}
