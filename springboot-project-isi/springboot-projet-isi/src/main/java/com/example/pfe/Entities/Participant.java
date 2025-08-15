package com.example.pfe.Entities;
import com.example.pfe.Entities.structure.StructCentrale;
import com.example.pfe.Entities.structure.StructRegionale;
import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "Participant")
@Builder
public class Participant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    String nom;
    String prenom;
    String email;
    int telephone;

    @ManyToOne
    @JoinColumn(name = "id_structRegionale")
    StructRegionale structRegionale;

    @ManyToOne
    @JoinColumn(name = "id_structCentrale")
    StructCentrale structCentrale;

    @ManyToOne
    @JoinColumn(name = "id_profil")
    Profil profil;
}
