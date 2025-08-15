package com.example.pfe.Dto.Employeur;

import com.example.pfe.Entities.Employeur;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseEmployeur {
    Long id;
    String nomEmployeur;

    public static ResponseEmployeur makeEmployeur(Employeur employeur){
        return ResponseEmployeur.builder()
                .id(employeur.getId())
                .nomEmployeur(employeur.getNomEmployeur())
                .build();
    }
}
