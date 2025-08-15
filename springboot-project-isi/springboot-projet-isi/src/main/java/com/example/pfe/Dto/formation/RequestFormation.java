package com.example.pfe.Dto.formation;


import com.example.pfe.Entities.Domaine;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RequestFormation {
    Long id;
    String titre;
    int annee;
    String datedebut;
    String datefin;
    int duree; // en jours
    double budget;
    Domaine domaine;
}
