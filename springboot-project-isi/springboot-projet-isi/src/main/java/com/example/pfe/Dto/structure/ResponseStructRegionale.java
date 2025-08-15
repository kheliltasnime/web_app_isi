package com.example.pfe.Dto.structure;

import com.example.pfe.Entities.structure.StructRegionale;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ResponseStructRegionale {
    Long id;
    String region;

    public static ResponseStructRegionale makeStructRegionale (StructRegionale structure){
        return ResponseStructRegionale.builder()
                .id(structure.getId())
                .region(structure.getRegion())
                .build();
    }
}
