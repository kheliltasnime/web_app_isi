package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.profil.RequestProfil;
import com.example.pfe.Dto.profil.ResponseProfil;
import com.example.pfe.Entities.Profil;
import com.example.pfe.Repository.ProfilRepository;
import com.example.pfe.Service.ProfilService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProfilServiceImpl implements ProfilService {
    @Autowired
    private ProfilRepository profilRepository;
    @Override
    public List<ResponseProfil> getAllProfil() {
        List<Profil> profil = profilRepository.findAll();
        List<ResponseProfil> userFormated = new ArrayList<>();
        for (Profil profil1 : profil){
            ResponseProfil member = ResponseProfil.makeProfil(profil1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public Boolean deleteProfil(Long id) {
        if (!profilRepository.existsById(id)) {
            return false;
        }
        profilRepository.deleteById(id);
        return true;
    }

    @Override
    public void createProfil(RequestProfil profilRequest) {
        Profil profil = Profil.builder()
                .id(profilRequest.getId())
                .libelle(profilRequest.getLibelle())
                .build();
        profilRepository.save(profil);

    }

    @Override
    public ResponseProfil getProfilById(Long id) {
        Optional<Profil> profil = profilRepository.findById(id);
        return ResponseProfil.makeProfil((profil.get()));
    }
}
