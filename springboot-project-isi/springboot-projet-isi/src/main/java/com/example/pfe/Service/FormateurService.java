package com.example.pfe.Service;

import com.example.pfe.Dto.Formateur.RequestFormateur;
import com.example.pfe.Dto.Formateur.ResponseFormateur;
import com.example.pfe.Dto.Formateur.ResuestFormateurUpdate;
import com.example.pfe.Entities.Formateur;

import java.util.List;
import java.util.Optional;

public interface FormateurService {
    List<ResponseFormateur> getAllFormateur();
    Boolean deleteFormateur(Long id);
    void createFormateur(RequestFormateur formateurRequest);
    Formateur updateFormateur(Long id, ResuestFormateurUpdate formateurRequest);
    ResponseFormateur getFormateurById(Long id);
    Optional<Formateur> getFormateurByEmail(String email);

}
