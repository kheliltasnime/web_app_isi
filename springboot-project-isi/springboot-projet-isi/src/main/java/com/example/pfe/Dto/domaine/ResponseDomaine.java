package com.example.pfe.Dto.domaine;

import com.example.pfe.Entities.Domaine;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseDomaine {
    Long id;
    String libelle;

    public static ResponseDomaine makeDomaine(Domaine domaine){
        return ResponseDomaine.builder()
                .id(domaine.getId())
                .libelle(domaine.getLibelle())
                .build();
    }
}
