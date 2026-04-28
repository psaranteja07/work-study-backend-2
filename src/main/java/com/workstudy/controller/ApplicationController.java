package com.workstudy.controller;

import com.workstudy.dto.MessageResponse;
import com.workstudy.model.Application;
import com.workstudy.model.Job;
import com.workstudy.model.User;
import com.workstudy.repository.ApplicationRepository;
import com.workstudy.repository.JobRepository;
import com.workstudy.repository.UserRepository;
import com.workstudy.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<?> applyForJob(@RequestBody Map<String, Long> requestData, @RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long studentId = jwtUtil.extractUserId(jwt);
        Long jobId = requestData.get("jobId");

        User student = userRepository.findById(studentId).orElse(null);
        Job job = jobRepository.findById(jobId).orElse(null);

        if (student == null || job == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new MessageResponse("Invalid job or student"));
        }

        if (!student.getRole().equals("STUDENT")) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(new MessageResponse("Only students can apply"));
        }

        Optional<Application> existing = applicationRepository.findByJobIdAndApplicantId(jobId, studentId);
        if (existing.isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new MessageResponse("You have already applied for this job"));
        }

        Application application = new Application();
        application.setApplicant(student);
        application.setJob(job);
        applicationRepository.save(application);

        return ResponseEntity.status(HttpStatus.CREATED).body(application);
    }

    @GetMapping
    public ResponseEntity<?> getApplications(@RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long userId = jwtUtil.extractUserId(jwt);
        User user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        if (user.getRole().equals("ADMIN")) {
            return ResponseEntity.ok(applicationRepository.findAll());
        } else {
            return ResponseEntity.ok(applicationRepository.findByApplicantId(userId));
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> requestData, @RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long userId = jwtUtil.extractUserId(jwt);
        User user = userRepository.findById(userId).orElse(null);

        if (user == null || !user.getRole().equals("ADMIN")) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(new MessageResponse("Access denied. Admin only."));
        }

        String newStatus = requestData.get("status");

        return applicationRepository.findById(id).map(app -> {
            app.setStatus(newStatus);
            return ResponseEntity.ok(applicationRepository.save(app));
        }).orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteApplication(@PathVariable Long id, @RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long studentId = jwtUtil.extractUserId(jwt);
        
        return applicationRepository.findById(id).map(app -> {
            if (!app.getApplicant().getId().equals(studentId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(new MessageResponse("You can only withdraw your own applications."));
            }
            applicationRepository.deleteById(id);
            return ResponseEntity.ok(new MessageResponse("Application withdrawn successfully."));
        }).orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
}
