package com.example.pfe.Dto.formation;

import com.example.pfe.Entities.Domaine;
import com.example.pfe.Entities.Formation;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseFormation {
    Long id;
    String titre;
    int annee;
    String datedebut;
    String datefin;
    int duree; // en jours
    double budget;
    Domaine domaine;

    public static ResponseFormation makeFormation (Formation formation ){
        return ResponseFormation .builder()
                .id(formation.getId())
                .titre(formation.getTitre())
                .annee(formation.getAnnee())
                .datedebut(formation.getDatedebut())
                .datefin(formation.getDatefin())
                .duree(formation.getDuree())
                .budget(formation.getBudget())
                .domaine(formation.getDomaine())
                .build();
    }
}
