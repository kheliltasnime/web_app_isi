package com.example.pfe.Dto.inscription;

import com.example.pfe.Entities.Formation;
import com.example.pfe.Entities.Inscription;
import com.example.pfe.Entities.Participant;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseInscription {
    Long id;
    Participant participant;
    Formation formation;

    public static ResponseInscription makeInscription(Inscription inscription){
        return ResponseInscription.builder()
                .id(inscription.getId())
                .participant(inscription.getParticipant())
                .formation(inscription.getFormation())
                .build();
    }
}
