package com.example.pfe.Dto.profil;

import com.example.pfe.Entities.Profil;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseProfil {
    Long id;
    String libelle;

    public static ResponseProfil makeProfil (Profil profil){
        return ResponseProfil.builder()
                .id(profil.getId())
                .libelle(profil.getLibelle())
                .build();
    }

}
