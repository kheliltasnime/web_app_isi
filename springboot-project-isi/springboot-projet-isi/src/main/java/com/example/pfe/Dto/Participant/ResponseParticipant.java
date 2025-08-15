package com.example.pfe.Dto.Participant;

import com.example.pfe.Entities.Participant;
import com.example.pfe.Entities.Profil;
import com.example.pfe.Entities.structure.StructCentrale;
import com.example.pfe.Entities.structure.StructRegionale;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseParticipant {
    Long id;
    String nom;
    String prenom;
    String email;
    int telephone;
    StructRegionale structRegionale;
    StructCentrale structCentrale;
    Profil profil;

    public static ResponseParticipant makeParticipant(Participant participant){
        return ResponseParticipant.builder()
                .id(participant.getId())
                .nom(participant.getNom())
                .prenom(participant.getPrenom())
                .telephone(participant.getTelephone())
                .email(participant.getEmail())
                .structRegionale(participant.getStructRegionale())
                .structCentrale(participant.getStructCentrale())
                .profil(participant.getProfil())
                .build();
    }
}
