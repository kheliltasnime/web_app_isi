package com.example.pfe.Entities;
import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "inscription")
@Builder
public class Inscription {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    @ManyToOne
    @JoinColumn(name = "id_participant")
    Participant participant;

    @ManyToOne
    @JoinColumn(name = "id_formation")
    Formation formation;
}
