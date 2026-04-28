package com.workstudy.controller;

import com.workstudy.dto.MessageResponse;
import com.workstudy.model.Job;
import com.workstudy.model.User;
import com.workstudy.model.WorkHours;
import com.workstudy.repository.JobRepository;
import com.workstudy.repository.UserRepository;
import com.workstudy.repository.WorkHoursRepository;
import com.workstudy.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/workhours")
public class WorkHoursController {

    @Autowired
    private WorkHoursRepository workHoursRepository;
    
    @Autowired
    private JobRepository jobRepository;
    
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<?> logWorkHours(@RequestBody Map<String, Object> requestData, @RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long studentId = jwtUtil.extractUserId(jwt);
        
        Long jobId = Long.valueOf(requestData.get("jobId").toString());
        Double hoursWorked = Double.valueOf(requestData.get("hoursWorked").toString());
        String description = (String) requestData.get("description");
        String dateString = (String) requestData.get("date");
        Date date = new Date();
        try {
             date = new SimpleDateFormat("yyyy-MM-dd").parse(dateString);
        } catch (ParseException e) {
             // Use current date if parsing fails
        }

        User student = userRepository.findById(studentId).orElse(null);
        Job job = jobRepository.findById(jobId).orElse(null);

        if (student == null || job == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new MessageResponse("Invalid job or student"));
        }

        WorkHours workHours = new WorkHours();
        workHours.setWorker(student);
        workHours.setJob(job);
        workHours.setHoursWorked(hoursWorked);
        workHours.setDescription(description);
        workHours.setDate(date);

        workHoursRepository.save(workHours);
        return ResponseEntity.status(HttpStatus.CREATED).body(workHours);
    }

    @GetMapping
    public ResponseEntity<?> getWorkHours(@RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long userId = jwtUtil.extractUserId(jwt);
        User user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        if (user.getRole().equals("ADMIN")) {
            return ResponseEntity.ok(workHoursRepository.findAll());
        } else {
            return ResponseEntity.ok(workHoursRepository.findByWorkerId(userId));
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteWorkHour(@PathVariable Long id, @RequestHeader("Authorization") String token) {
        String jwt = token.substring(7);
        Long studentId = jwtUtil.extractUserId(jwt);
        
        return workHoursRepository.findById(id).map(w -> {
            if (!w.getWorker().getId().equals(studentId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(new MessageResponse("You can only delete your own logged hours."));
            }
            workHoursRepository.deleteById(id);
            return ResponseEntity.ok(new MessageResponse("Action successfully executed."));
        }).orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
}
