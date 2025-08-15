package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.Employeur.RequestEmployeur;
import com.example.pfe.Dto.Employeur.ResponseEmployeur;
import com.example.pfe.Entities.Employeur;
import com.example.pfe.Repository.EmployeurRepository;
import com.example.pfe.Service.EmployeurService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
@Service
@RequiredArgsConstructor
public class EmployeurServiceImpl implements EmployeurService {
    @Autowired
    private EmployeurRepository employeurRepository;


    @Override
    public List<ResponseEmployeur> getAllEmployeur() {
        List<Employeur> employeur = employeurRepository.findAll();
        List<ResponseEmployeur> userFormated = new ArrayList<>();
        for (Employeur employeur1 : employeur){
            ResponseEmployeur member = ResponseEmployeur.makeEmployeur(employeur1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createEmployeur(RequestEmployeur employeurRequest) {
        Employeur employeur = Employeur.builder()
                .id(employeurRequest.getId())
                .nomEmployeur(employeurRequest.getNomEmployeur())
                .build();
        employeurRepository.save(employeur);
    }

    @Override
    public ResponseEmployeur getEmployeurById(Long id) {
        Optional<Employeur> employeur = employeurRepository.findById(id);
        return ResponseEmployeur.makeEmployeur((employeur.get()));
    }



    @Override
    public Boolean deleteEmployeur(Long id) {
        if (!employeurRepository.existsById(id)) {
            return false;
        }
        employeurRepository.deleteById(id);
        return true;
    }
}

