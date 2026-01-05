package com.example.demo.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Entity.User;
import com.example.demo.Repo.UserRepo;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private UserRepo userRepo;

    // --- LOGIN ---
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginUser) {
        // Trim inputs
        String email = loginUser.getEmail() != null ? loginUser.getEmail().trim() : null;
        String password = loginUser.getPassword() != null ? loginUser.getPassword().trim() : null;

        if (email == null || password == null || email.isEmpty() || password.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                                 .body("Email and password are required");
        }

        User user = userRepo.findByEmail(email);

        if (user == null || !user.getPassword().trim().equals(password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                                 .body("Invalid email or password");
        }

        // Hide password in response
        user.setPassword(null);
        return ResponseEntity.ok(user);
    }

    // --- SIGNUP ---
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody @Valid User newUser) {

        // Trim inputs
        String email = newUser.getEmail() != null ? newUser.getEmail().trim() : null;
        String name = newUser.getName() != null ? newUser.getName().trim() : null;
        String password = newUser.getPassword() != null ? newUser.getPassword().trim() : null;

        if (email == null || name == null || password == null ||
            email.isEmpty() || name.isEmpty() || password.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                                 .body("Name, email, and password are required");
        }

        if (userRepo.findByEmail(email) != null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                                 .body("Email already exists");
        }

        // Save new user
        User savedUser = userRepo.save(newUser);

        // Hide password in response
        savedUser.setPassword(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }
}
