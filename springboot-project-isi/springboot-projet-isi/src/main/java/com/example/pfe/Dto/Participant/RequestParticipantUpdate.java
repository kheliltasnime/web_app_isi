package com.example.pfe.Dto.Participant;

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
public class RequestParticipantUpdate {
    Long id;
    String email;
    int telephone;
    StructRegionale structRegionale;
    StructCentrale structCentrale;
    Profil profil;
}
