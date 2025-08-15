package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.inscription.RequestInscription;
import com.example.pfe.Dto.inscription.RequestInscriptionUpdate;
import com.example.pfe.Dto.inscription.ResponseInscription;
import com.example.pfe.Entities.Inscription;
import com.example.pfe.Repository.InscriptionRepository;
import com.example.pfe.Service.InscriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
@Service
@RequiredArgsConstructor
public class InscriptionServiceImpl implements InscriptionService {
    @Autowired
    private InscriptionRepository inscriptionRepository;


    @Override
    public List<ResponseInscription> getAllInscription() {
        List<Inscription> inscription = inscriptionRepository.findAll();
        List<ResponseInscription> userFormated = new ArrayList<>();
        for (Inscription inscription1 : inscription){
            ResponseInscription member = ResponseInscription.makeInscription(inscription1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createInscription(RequestInscription inscriptionRequest) {
        Inscription inscription = Inscription.builder()
                .id(inscriptionRequest.getId())
                .participant(inscriptionRequest.getParticipant())
                .formation(inscriptionRequest.getFormation())
                .build();
        inscriptionRepository.save(inscription);
    }

    @Override
    public Inscription updateInscription(Long id, RequestInscriptionUpdate inscriptionRequest) {
        Inscription inscription = inscriptionRepository.findById(id).orElseThrow();
        if (inscriptionRequest.getParticipant() != null) {
            inscription.setParticipant(inscriptionRequest.getParticipant());
        }
        if (inscriptionRequest.getFormation() != null) {
            inscription.setFormation(inscriptionRequest.getFormation());
        }
        return inscriptionRepository.save(inscription);
    }

    @Override
    public ResponseInscription getInscriptionById(Long id) {
        Optional<Inscription> inscription = inscriptionRepository.findById(id);
        return ResponseInscription.makeInscription((inscription.get()));
    }



    @Override
    public Boolean deleteInscription(Long id) {
        if (!inscriptionRepository.existsById(id)) {
            return false;
        }
        inscriptionRepository.deleteById(id);
        return true;
    }
}
