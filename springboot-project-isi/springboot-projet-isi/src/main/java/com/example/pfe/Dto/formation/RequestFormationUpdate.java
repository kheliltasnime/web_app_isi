package com.example.pfe.Dto.formation;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RequestFormationUpdate {
    Long id;
    String datedebut;
    String datefin;
    int duree; // en jours
    double budget;
}
