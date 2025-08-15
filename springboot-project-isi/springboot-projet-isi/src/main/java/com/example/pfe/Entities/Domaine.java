package com.example.pfe.Entities;

import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "domaine")
@Builder
public class Domaine {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    String libelle;
}
