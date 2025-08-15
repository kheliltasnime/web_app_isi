package com.example.pfe.Dto.inscription;

import com.example.pfe.Entities.Formation;
import com.example.pfe.Entities.Participant;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RequestInscriptionUpdate {
    Long id;
    Participant participant;
    Formation formation;
}
