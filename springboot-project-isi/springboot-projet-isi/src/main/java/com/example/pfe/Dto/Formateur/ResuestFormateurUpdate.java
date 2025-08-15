package com.example.pfe.Dto.Formateur;

import com.example.pfe.Entities.Employeur;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResuestFormateurUpdate {
    Long id;
    String email;
    int telephone;
    String type;
    Employeur employeur;
}
