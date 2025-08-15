package com.example.pfe.Service;

import com.example.pfe.Dto.inscription.RequestInscription;
import com.example.pfe.Dto.inscription.RequestInscriptionUpdate;
import com.example.pfe.Dto.inscription.ResponseInscription;
import com.example.pfe.Entities.Inscription;

import java.util.List;

public interface InscriptionService {
    List<ResponseInscription> getAllInscription();
    Boolean deleteInscription(Long id);
    void createInscription(RequestInscription inscriptionRequest);
    Inscription updateInscription(Long id, RequestInscriptionUpdate inscriptionRequest);
    ResponseInscription getInscriptionById(Long id);
}
