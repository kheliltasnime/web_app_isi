package com.example.pfe.Dto.Utilisateur;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RequestUtilisateur {
    Long id;
    String login;
    String nom;
    String prenom;
    @Max(value = 99999999 , message = "Phone number invalid ")
    @Min(value = 10000000 , message = "Phone number invalid ")
    int telephone;
    @NotBlank(message = "email is required")
    @Email(message = "Email not valid")
    String email;
    @NotBlank(message = "password is required")
    String password;
    String role;
    String statut;


}
