package com.example.pfe.Service;

import com.example.pfe.Dto.Employeur.RequestEmployeur;
import com.example.pfe.Dto.Employeur.ResponseEmployeur;

import java.util.List;

public interface EmployeurService {
    List<ResponseEmployeur> getAllEmployeur();
    Boolean deleteEmployeur(Long id);
    void createEmployeur(RequestEmployeur employeurRequest);
    ResponseEmployeur getEmployeurById(Long id);
}
