package com.example.pfe.Repository;

import com.example.pfe.Entities.Employeur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.stereotype.Repository;

@EnableJpaRepositories
@Repository
public interface EmployeurRepository  extends JpaRepository<Employeur,Long> {
}
