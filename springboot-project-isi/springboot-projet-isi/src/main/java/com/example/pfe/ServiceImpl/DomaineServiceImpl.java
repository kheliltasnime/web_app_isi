package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.domaine.RequestDomaine;
import com.example.pfe.Dto.domaine.ResponseDomaine;
import com.example.pfe.Entities.Domaine;
import com.example.pfe.Repository.DomaineRepository;
import com.example.pfe.Service.DomaineService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class DomaineServiceImpl implements DomaineService {
    @Autowired
    private DomaineRepository domaineRepository;


    @Override
    public List<ResponseDomaine> getAllDomaine() {
        List<Domaine> domaines = domaineRepository.findAll();
        List<ResponseDomaine> userFormated = new ArrayList<>();
        for (Domaine domaine1 : domaines){
            ResponseDomaine member = ResponseDomaine.makeDomaine(domaine1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createDomaine(RequestDomaine domaineRequest) {
        Domaine domaine = Domaine.builder()
                .id(domaineRequest.getId())
                .libelle(domaineRequest.getLibelle())
                .build();
        domaineRepository.save(domaine);
    }

    @Override
    public ResponseDomaine getDomaineById(Long id) {
        Optional<Domaine> domaine = domaineRepository.findById(id);
        return ResponseDomaine.makeDomaine((domaine.get()));
    }



    @Override
    public Boolean deleteDomaine(Long id) {
        if (!domaineRepository.existsById(id)) {
            return false;
        }
        domaineRepository.deleteById(id);
        return true;
    }

    @Override
    public Domaine updateDomaine(Long id, RequestDomaine domaineRequest) {
        Domaine domaine = domaineRepository.findById(id).orElseThrow();
        if (domaineRequest.getLibelle() != null) {
            domaine.setLibelle(domaineRequest.getLibelle());
        }
        return domaineRepository.save(domaine);
    }
}
