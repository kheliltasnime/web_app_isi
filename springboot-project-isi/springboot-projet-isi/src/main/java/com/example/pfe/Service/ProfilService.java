package com.example.pfe.Service;

import com.example.pfe.Dto.profil.RequestProfil;
import com.example.pfe.Dto.profil.ResponseProfil;

import java.util.List;

public interface ProfilService {
    List<ResponseProfil> getAllProfil();
    Boolean deleteProfil(Long id);
    void createProfil(RequestProfil profilRequest);
    ResponseProfil getProfilById(Long id);
}
