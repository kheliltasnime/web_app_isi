package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.Participant.RequestParticipant;
import com.example.pfe.Dto.Participant.RequestParticipantUpdate;
import com.example.pfe.Dto.Participant.ResponseParticipant;
import com.example.pfe.Entities.Participant;
import com.example.pfe.Repository.ParticipantRepository;
import com.example.pfe.Service.ParticipantService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ParticipantServiceImpl implements ParticipantService {
    @Autowired
    private ParticipantRepository participantRepository;


    @Override
    public List<ResponseParticipant> getAllParticipant() {
        List<Participant> participant = participantRepository.findAll();
        List<ResponseParticipant> userFormated = new ArrayList<>();
        for (Participant participant1 : participant){
            ResponseParticipant member = ResponseParticipant.makeParticipant(participant1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createParticipant(RequestParticipant participantRequest) {
        Participant participant = Participant.builder()
                .id(participantRequest.getId())
                .nom(participantRequest.getNom())
                .prenom(participantRequest.getPrenom())
                .email(participantRequest.getEmail())
                .telephone(participantRequest.getTelephone())
                .structRegionale(participantRequest.getStructRegionale())
                .structCentrale(participantRequest.getStructCentrale())
                .profil(participantRequest.getProfil())
                .build();
        participantRepository.save(participant);
    }

    @Override
    public Participant updateParticipant(Long id, RequestParticipantUpdate participantRequest) {
        Participant participant = participantRepository.findById(id).orElseThrow();
        if (participantRequest.getEmail() != null) {
            participant.setEmail(participantRequest.getEmail());
        }
        if (participantRequest.getTelephone() != 00000000) {
            participant.setTelephone(participantRequest.getTelephone());
        }
        if (participantRequest.getStructRegionale() != null) {
            participant.setStructRegionale(participantRequest.getStructRegionale());
        }
        if (participantRequest.getStructCentrale() != null) {
            participant.setStructCentrale(participantRequest.getStructCentrale());
        }
        if (participantRequest.getProfil() != null) {
            participant.setProfil(participantRequest.getProfil());
        }
        return participantRepository.save(participant);
    }

    @Override
    public ResponseParticipant getParticipantById(Long id) {
        Optional<Participant> participant = participantRepository.findById(id);
        return ResponseParticipant.makeParticipant((participant.get()));
    }

    @Override
    public Optional<Participant> getParticipantByEmail(String email) {
        return participantRepository.getByEmail(email);
    }


    @Override
    public Boolean deleteParticipant(Long id) {
        if (!participantRepository.existsById(id)) {
            return false;
        }
        participantRepository.deleteById(id);
        return true;
    }
}
