package com.workstudy.config;

import com.workstudy.model.User;
import com.workstudy.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByEmail("admin@workstudy.com").isEmpty()) {
                User defaultAdmin = new User();
                defaultAdmin.setName("Admin Super");
                defaultAdmin.setEmail("admin@workstudy.com");
                defaultAdmin.setPassword(passwordEncoder.encode("admin123"));
                defaultAdmin.setRole("ADMIN");
                userRepository.save(defaultAdmin);
                System.out.println("✅ Default admin created: admin@workstudy.com / admin123");
            }
        };
    }
}
