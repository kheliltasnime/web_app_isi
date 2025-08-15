package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.Formateur.RequestFormateur;
import com.example.pfe.Dto.Formateur.ResponseFormateur;
import com.example.pfe.Dto.Formateur.ResuestFormateurUpdate;
import com.example.pfe.Entities.Formateur;
import com.example.pfe.Repository.FormateurRepository;
import com.example.pfe.Service.FormateurService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class FormateurServiceImpl implements FormateurService {
    @Autowired
    private FormateurRepository formateurRepository;


    @Override
    public List<ResponseFormateur> getAllFormateur() {
        List<Formateur> formateur = formateurRepository.findAll();
        List<ResponseFormateur> userFormated = new ArrayList<>();
        for (Formateur formateur1 : formateur){
            ResponseFormateur member = ResponseFormateur.makeFormateur(formateur1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createFormateur(RequestFormateur formateurRequest) {
        Formateur formateur = Formateur.builder()
                .id(formateurRequest.getId())
                .nom(formateurRequest.getNom())
                .prenom(formateurRequest.getPrenom())
                .email(formateurRequest.getEmail())
                .telephone(formateurRequest.getTelephone())
                .type(formateurRequest.getType())
                .employeur(formateurRequest.getEmployeur())
                .build();
        formateurRepository.save(formateur);
    }

    @Override
    public ResponseFormateur getFormateurById(Long id) {
        Optional<Formateur> formateur = formateurRepository.findById(id);
        return ResponseFormateur.makeFormateur((formateur.get()));
    }

    @Override
    public Optional<Formateur> getFormateurByEmail(String email) {
        return formateurRepository.getByEmail(email);
    }


    @Override
    public Boolean deleteFormateur(Long id) {
        if (!formateurRepository.existsById(id)) {
            return false;
        }
        formateurRepository.deleteById(id);
        return true;
    }

    @Override
    public Formateur updateFormateur(Long id, ResuestFormateurUpdate formateurRequest) {
        Formateur formateur = formateurRepository.findById(id).orElseThrow();
        if (formateurRequest.getEmail() != null) {
            formateur.setEmail(formateurRequest.getEmail());
        }
        if (formateurRequest.getTelephone() != 00000000) {
            formateur.setTelephone(formateurRequest.getTelephone());
        }
        if (formateurRequest.getType() != null) {
            formateur.setType(formateurRequest.getType());
        }
        if (formateurRequest.getEmployeur() != null) {
            formateur.setEmployeur(formateurRequest.getEmployeur());
        }
        return formateurRepository.save(formateur);
    }
}
