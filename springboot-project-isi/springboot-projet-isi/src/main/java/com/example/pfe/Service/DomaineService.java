package com.example.pfe.Service;

import com.example.pfe.Dto.domaine.RequestDomaine;
import com.example.pfe.Dto.domaine.ResponseDomaine;
import com.example.pfe.Entities.Domaine;

import java.util.List;

public interface DomaineService {
    List<ResponseDomaine> getAllDomaine();
    Boolean deleteDomaine(Long id);
    void createDomaine(RequestDomaine domaineRequest);
    Domaine updateDomaine(Long id, RequestDomaine domaineRequest);
    ResponseDomaine getDomaineById(Long id);
}
