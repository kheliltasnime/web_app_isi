package com.example.pfe.Repository;

import com.example.pfe.Entities.Participant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@EnableJpaRepositories
@Repository
public interface ParticipantRepository extends JpaRepository<Participant,Long> {
    Optional<Participant> getByEmail(String email);
}
