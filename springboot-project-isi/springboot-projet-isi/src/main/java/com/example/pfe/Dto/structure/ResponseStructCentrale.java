package com.example.pfe.Dto.structure;

import com.example.pfe.Entities.structure.StructCentrale;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseStructCentrale {
    Long id;
    String libelle;

    public static ResponseStructCentrale makeStructCentrale (StructCentrale structure){
        return ResponseStructCentrale.builder()
                .id(structure.getId())
                .libelle(structure.getLibelle())
                .build();
    }
}
