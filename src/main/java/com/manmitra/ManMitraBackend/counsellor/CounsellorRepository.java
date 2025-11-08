package com.manmitra.ManMitraBackend.counsellor;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface CounsellorRepository extends JpaRepository<Counsellor, Integer> {
    
    Optional<Counsellor> findCounsellorByEmail(String email);

}