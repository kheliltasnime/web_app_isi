package com.example.pfe.Dto.Utilisateur;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RequestUtilisateurUpdate {
    Long id;
    String login;
    @NotBlank(message = "email is required")
    @Email(message = "Email not valid")
    String email;
    String password;
    int telephone;
    String role;
    String statut="Active";
}
