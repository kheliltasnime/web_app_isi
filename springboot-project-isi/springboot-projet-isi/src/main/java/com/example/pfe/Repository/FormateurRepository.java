package com.example.pfe.Repository;

import com.example.pfe.Entities.Formateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@EnableJpaRepositories
@Repository
public interface FormateurRepository extends JpaRepository<Formateur,Long> {
    Optional<Formateur> getByEmail(String email);
    Optional<Formateur> findById(Long id);
}
