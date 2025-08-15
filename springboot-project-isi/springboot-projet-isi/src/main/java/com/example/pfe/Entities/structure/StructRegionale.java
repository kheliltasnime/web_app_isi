package com.example.pfe.Entities.structure;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "structRegionale")
@Builder
public class StructRegionale {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    @Column(nullable = false)
    String region;

    @PrePersist
    @PreUpdate
    private void validateRegion() {
        if (!getAllowedRegions().contains(region.toUpperCase())) {
            throw new IllegalArgumentException("Région invalide : " + region);
        }
    }

    List<String> getAllowedRegions() {
        return List.of(
                "ARIANA", "BEJA", "BEN AROUS", "BIZERTE", "GABES", "GAFSA", "JENDOUBA",
                "KAIROUAN", "KASSERINE", "KEBILI", "KEF", "MAHDIA", "MANOUBA", "MEDENINE",
                "MONASTIR", "NABEUL", "SFAX", "SIDI BOUZID", "SILIANA", "SOUSSE",
                "TATAOUINE", "TOZEUR", "TUNIS", "ZAGHOUAN"
        );
    }
}
