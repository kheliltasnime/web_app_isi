package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.formation.RequestFormation;
import com.example.pfe.Dto.formation.RequestFormationUpdate;
import com.example.pfe.Dto.formation.ResponseFormation;
import com.example.pfe.Entities.Formation;
import com.example.pfe.Repository.FormationRepository;
import com.example.pfe.Service.FormationService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class FormationServiceImpl implements FormationService {
    @Autowired
    private FormationRepository formationRepository;


    @Override
    public List<ResponseFormation> getAllFormation() {
        List<Formation> formation = formationRepository.findAll();
        List<ResponseFormation> userFormated = new ArrayList<>();
        for (Formation formation1 : formation){
            ResponseFormation member = ResponseFormation.makeFormation(formation1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createFormation(RequestFormation formationRequest) {
        Formation formation = Formation.builder()
                .id(formationRequest.getId())
                .titre(formationRequest.getTitre())
                .annee(formationRequest.getAnnee())
                .datedebut(formationRequest.getDatedebut())
                .datefin(formationRequest.getDatefin())
                .duree(formationRequest.getDuree())
                .budget(formationRequest.getBudget())
                .domaine(formationRequest.getDomaine())
                .build();
        formationRepository.save(formation);
    }

    @Override
    public Formation updateFormation(Long id, RequestFormationUpdate formationRequest) {
        Formation formation = formationRepository.findById(id).orElseThrow();
        if (formationRequest.getDuree() != 0) {
            formation.setDuree(formationRequest.getDuree());
        }
        if (formationRequest.getDatedebut() != null) {
            formation.setDatedebut(formationRequest.getDatedebut());
        }
        if (formationRequest.getDatefin() != null) {
            formation.setDatefin(formationRequest.getDatefin());
        }
        if (formationRequest.getBudget() != 0) {
            formation.setBudget(formationRequest.getBudget());
        }
        return formationRepository.save(formation);
    }

    @Override
    public ResponseFormation getFormationById(Long id) {
        Optional<Formation> formation = formationRepository.findById(id);
        return ResponseFormation.makeFormation((formation.get()));
    }



    @Override
    public Boolean deleteFormation(Long id) {
        if (!formationRepository.existsById(id)) {
            return false;
        }
        formationRepository.deleteById(id);
        return true;
    }
}
