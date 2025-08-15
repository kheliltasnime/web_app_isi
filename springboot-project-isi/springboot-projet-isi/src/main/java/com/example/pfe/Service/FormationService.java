package com.example.pfe.Service;

import com.example.pfe.Dto.formation.RequestFormation;
import com.example.pfe.Dto.formation.RequestFormationUpdate;
import com.example.pfe.Dto.formation.ResponseFormation;
import com.example.pfe.Entities.Formation;

import java.util.List;

public interface FormationService {
    List<ResponseFormation> getAllFormation();
    Boolean deleteFormation(Long id);
    void createFormation(RequestFormation formationRequest);
    Formation updateFormation(Long id, RequestFormationUpdate formationRequest);
    ResponseFormation getFormationById(Long id);
}
