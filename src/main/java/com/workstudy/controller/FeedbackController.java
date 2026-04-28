package com.workstudy.controller;

import com.workstudy.dto.MessageResponse;
import com.workstudy.model.Feedback;
import com.workstudy.model.Job;
import com.workstudy.model.User;
import com.workstudy.repository.FeedbackRepository;
import com.workstudy.repository.JobRepository;
import com.workstudy.repository.UserRepository;
import com.workstudy.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackRepository feedbackRepository;
    
    @Autowired
    private JobRepository jobRepository;
    
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<?> submitFeedback(@RequestBody Map<String, Object> requestData, @RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long studentId = jwtUtil.extractUserId(jwt);
        
        Long jobId = Long.valueOf(requestData.get("jobId").toString());
        Integer rating = Integer.valueOf(requestData.get("rating").toString());
        String comment = (String) requestData.get("comment");

        User student = userRepository.findById(studentId).orElse(null);
        Job job = jobRepository.findById(jobId).orElse(null);

        if (student == null || job == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new MessageResponse("Invalid job or student"));
        }

        Feedback feedback = new Feedback();
        feedback.setAuthor(student);
        feedback.setJob(job);
        feedback.setRating(rating);
        feedback.setComment(comment);

        feedbackRepository.save(feedback);
        return ResponseEntity.status(HttpStatus.CREATED).body(feedback);
    }

    @GetMapping
    public ResponseEntity<?> getFeedback(@RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long userId = jwtUtil.extractUserId(jwt);
        User user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        // Both Admin and Student can view all feedback
        return ResponseEntity.ok(feedbackRepository.findAll());
    }
}
