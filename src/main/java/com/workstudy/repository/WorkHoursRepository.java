package com.workstudy.repository;

import com.workstudy.model.WorkHours;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WorkHoursRepository extends JpaRepository<WorkHours, Long> {
    List<WorkHours> findByWorkerId(Long workerId);
}
