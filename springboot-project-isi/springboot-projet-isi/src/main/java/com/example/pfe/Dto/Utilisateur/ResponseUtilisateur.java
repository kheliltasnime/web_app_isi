package com.example.pfe.Dto.Utilisateur;

import com.example.pfe.Entities.Utilisateur;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseUtilisateur {
    Long id;
    String login;
    String nom;
    String prenom;
    int telephone;
    String email;
    String password;
    String role;
    String statut="Active";
    private Instant createdAt;
    private Instant updatedAt;

    public static ResponseUtilisateur makeUtilisateur(Utilisateur utilisateur){
        return ResponseUtilisateur.builder()
                .id(utilisateur.getId())
                .login(utilisateur.getLogin())
                .nom(utilisateur.getNom())
                .prenom(utilisateur.getPrenom())
                .telephone(utilisateur.getTelephone())
                .email(utilisateur.getEmail())
                .password(utilisateur.getPassword())
                .role(utilisateur.getRole())
                .statut(utilisateur.getStatut())
                .createdAt(utilisateur.getCreatedAt())
                .updatedAt(utilisateur.getUpdatedAt())
                .build();
    }

}
