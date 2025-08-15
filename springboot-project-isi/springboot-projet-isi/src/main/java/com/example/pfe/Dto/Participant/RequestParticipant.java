package com.example.pfe.Dto.Participant;

import com.example.pfe.Entities.Profil;
import com.example.pfe.Entities.structure.StructCentrale;
import com.example.pfe.Entities.structure.StructRegionale;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RequestParticipant {
    Long id;
    String nom;
    String prenom;
    String email;
    @Max(value = 99999999 , message = "Phone number invalid ")
    @Min(value = 10000000 , message = "Phone number invalid ")
    int telephone;
    StructRegionale structRegionale;
    StructCentrale structCentrale;
    Profil profil;
}
