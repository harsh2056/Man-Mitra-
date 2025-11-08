package com.manmitra.ManMitraBackend.counsellor;

import com.manmitra.ManMitraBackend.student.LoginRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping(path = "api/v1/counsellor")
public class CounsellorController {

    @Autowired
    private CounsellorService counsellorService;

    @PostMapping("/register")
    public ResponseEntity<?> registerCounsellor(
            @RequestParam("email") String email,
            @RequestParam("fullName") String fullName,
            @RequestParam("password") String password,
            @RequestParam("profession") String profession,
            @RequestParam("degreeFile") MultipartFile file) {
        
        try {
            Counsellor newCounsellor = counsellorService.registerCounsellor(email, fullName, password, profession, file);
            return ResponseEntity.ok(newCounsellor);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginCounsellor(@RequestBody LoginRequest loginRequest) {
        try {
            Counsellor counsellor = counsellorService.loginCounsellor(loginRequest.getEmail(), loginRequest.getPassword());
            return ResponseEntity.ok(counsellor);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
}