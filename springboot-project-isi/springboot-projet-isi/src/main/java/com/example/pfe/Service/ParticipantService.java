package com.example.pfe.Service;

import com.example.pfe.Dto.Participant.RequestParticipant;
import com.example.pfe.Dto.Participant.RequestParticipantUpdate;
import com.example.pfe.Dto.Participant.ResponseParticipant;
import com.example.pfe.Entities.Participant;

import java.util.List;
import java.util.Optional;

public interface ParticipantService {
    List<ResponseParticipant> getAllParticipant();
    Boolean deleteParticipant(Long id);
    void createParticipant(RequestParticipant participantRequest);
    Participant updateParticipant(Long id, RequestParticipantUpdate participantrRequest);
    ResponseParticipant getParticipantById(Long id);
    Optional<Participant> getParticipantByEmail(String email);
}
