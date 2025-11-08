package com.manmitra.ManMitraBackend.counsellor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;

@Service
public class CounsellorService {

    private final CounsellorRepository counsellorRepo;
    private final PasswordEncoder passEncoder;
    private final Path fileStoragePath;

    @Autowired
    public CounsellorService(CounsellorRepository repo, PasswordEncoder encoder) {
        this.counsellorRepo = repo;
        this.passEncoder = encoder;
        
        this.fileStoragePath = Paths.get("user-uploads").toAbsolutePath().normalize();
        
        try {
            Files.createDirectories(this.fileStoragePath);
        } catch (Exception e) {
            throw new RuntimeException("Could not initialize storage directory!");
        }
    }

    public Counsellor registerCounsellor(String email, String fullName, String password, String profession, MultipartFile file) {
        
        if (counsellorRepo.findCounsellorByEmail(email).isPresent()) {
            throw new IllegalStateException("Email already registered");
        }

        String filename = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        
        try {
            Files.copy(file.getInputStream(), this.fileStoragePath.resolve(filename));
        } catch (Exception e) {
            throw new RuntimeException("Failed to store file!");
        }

        Counsellor newCounsellor = new Counsellor();
        newCounsellor.setEmail(email);
        newCounsellor.setFullName(fullName);
        newCounsellor.setProfession(profession);
        newCounsellor.setPassword(passEncoder.encode(password));
        newCounsellor.setDegreeFilePath(filename);
        newCounsellor.setApproved(false);

        return counsellorRepo.save(newCounsellor);
    }

    public Counsellor loginCounsellor(String email, String password) {
        
        Counsellor counsellor = counsellorRepo.findCounsellorByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Counsellor not found"));

        if (!passEncoder.matches(password, counsellor.getPassword())) {
            throw new IllegalStateException("Invalid password");
        }

        if (counsellor.isApproved() == false) {
            throw new IllegalStateException("Account not yet approved by administrator");
        }

        return counsellor;
    }
}