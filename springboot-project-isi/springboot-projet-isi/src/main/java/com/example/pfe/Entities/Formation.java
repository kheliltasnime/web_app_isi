package com.example.pfe.Entities;
import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "formation")
@Builder
public class Formation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    String titre;
    int annee;
    String datedebut;
    String datefin;
    int duree; // en jours
    double budget;

    @ManyToOne
    @JoinColumn(name = "id_domaine")
    Domaine domaine;
}
