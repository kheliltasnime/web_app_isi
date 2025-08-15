package com.example.pfe.Entities;
import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "formateur")
@Builder
public class Formateur {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    String nom;
    String prenom;
    String email;
    int telephone;
    //@Enumerated(EnumType.STRING)
    String type;


    @ManyToOne
    @JoinColumn(name = "id_employeur")
    Employeur employeur;
}
