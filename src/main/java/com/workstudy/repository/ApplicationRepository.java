package com.workstudy.repository;

import com.workstudy.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByApplicantId(Long applicantId);
    Optional<Application> findByJobIdAndApplicantId(Long jobId, Long applicantId);
}
