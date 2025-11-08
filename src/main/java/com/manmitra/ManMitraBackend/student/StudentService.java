package com.manmitra.ManMitraBackend.student;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepo;
    private final PasswordEncoder passEncoder;

    @Autowired
    public StudentService(StudentRepository studentRepo, PasswordEncoder passEncoder) {
        this.studentRepo = studentRepo;
        this.passEncoder = passEncoder;
    }

    public Student loginStudent(String email, String plainPassword) {
        
        Student student = studentRepo.findStudentByEmail(email)
            .orElseThrow(() -> new IllegalStateException("User not found"));

        if (passEncoder.matches(plainPassword, student.getPassword())) {
            return student;
        } else {
            throw new IllegalStateException("Invalid password");
        }
    }

    public Student registerStudent(Student studentData) {
        
        Optional<Student> studentExists = studentRepo.findStudentByEmail(studentData.getEmail());
        if (studentExists.isPresent()) {
            throw new IllegalStateException("Email already taken");
        }
        
        String encryptedPassword = passEncoder.encode(studentData.getPassword());
        studentData.setPassword(encryptedPassword); 
        
        return studentRepo.save(studentData);
    }
}