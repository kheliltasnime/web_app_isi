package com.example.pfe.Entities;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;


@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "utilisateur")
@Builder
public class Utilisateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
     Long id;
    String login;
     String nom;
     String prenom;
    int telephone;
     String email;
     String password;
    String role;
     String statut; // Actif ou Inactif

    //@ManyToOne
    //@JoinColumn(name = "id_role")





    @CreationTimestamp
    private Instant createdAt;
    @UpdateTimestamp
    private Instant updatedAt;

    public Utilisateur(Long id, String login,String nom, String prenom, int telephone, String email, String password, String role, String statut) {
        this.id = id;
        this.login=login;
        this.nom=nom;
        this.prenom=prenom;
        this.telephone=telephone;
        this.email = email;
        this.password = password;
        this.role=role;
        this.statut=statut;



    }
}
