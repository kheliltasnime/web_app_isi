package com.example.pfe.Repository;

import com.example.pfe.Entities.structure.StructRegionale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.stereotype.Repository;

@EnableJpaRepositories
@Repository
public interface StructRegionaleRepository extends JpaRepository<StructRegionale,Long> {
}
