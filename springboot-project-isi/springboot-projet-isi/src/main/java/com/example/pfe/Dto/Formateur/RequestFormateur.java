package com.example.pfe.Dto.Formateur;


import com.example.pfe.Entities.Employeur;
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
public class RequestFormateur {
    Long id;
    String nom;
    String prenom;
    @NotBlank(message = "email is required")
    @Email(message = "Email not valid")
    String email;
    @Max(value = 99999999 , message = "Phone number invalid ")
    @Min(value = 10000000 , message = "Phone number invalid ")
    int telephone;
    String type;
    Employeur employeur;
}
