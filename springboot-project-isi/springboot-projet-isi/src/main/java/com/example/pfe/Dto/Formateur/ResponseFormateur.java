package com.example.pfe.Dto.Formateur;

import com.example.pfe.Entities.Employeur;
import com.example.pfe.Entities.Formateur;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseFormateur {
    Long id;
    String nom;
    String prenom;
    String email;
    int telephone;
    String type;
    Employeur employeur;

    public static ResponseFormateur makeFormateur(Formateur formateur){
        return ResponseFormateur.builder()
                .id(formateur.getId())
                .nom(formateur.getNom())
                .prenom(formateur.getPrenom())
                .telephone(formateur.getTelephone())
                .email(formateur.getEmail())
                .type(formateur.getType())
                .employeur(formateur.getEmployeur())
                .build();
    }
}
