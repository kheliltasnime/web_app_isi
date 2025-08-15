package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.structure.RequestStructCentrale;
import com.example.pfe.Dto.structure.ResponseStructCentrale;
import com.example.pfe.Entities.structure.StructCentrale;
import com.example.pfe.Repository.StructCentraleRepository;
import com.example.pfe.Service.StructCentraleService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class StructCentraleServiceImpl implements StructCentraleService {
    @Autowired
    private StructCentraleRepository structCentraleRepository;


    @Override
    public List<ResponseStructCentrale> getAllStructCentrale() {
        List<StructCentrale> structCentrale = structCentraleRepository.findAll();
        List<ResponseStructCentrale> userFormated = new ArrayList<>();
        for (StructCentrale structCentrale1 : structCentrale){
            ResponseStructCentrale member = ResponseStructCentrale.makeStructCentrale(structCentrale1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createStructCentrale(RequestStructCentrale structCentraleRequest) {
        StructCentrale structCentrale = StructCentrale.builder()
                .id(structCentraleRequest.getId())
                .libelle(structCentraleRequest.getLibelle())
                .build();
        structCentraleRepository.save(structCentrale);
    }

    @Override
    public ResponseStructCentrale getStructCentraleById(Long id) {
        Optional<StructCentrale> structCentrale = structCentraleRepository.findById(id);
        return ResponseStructCentrale.makeStructCentrale((structCentrale.get()));
    }



    @Override
    public Boolean deleteStructCentrale(Long id) {
        if (!structCentraleRepository.existsById(id)) {
            return false;
        }
        structCentraleRepository.deleteById(id);
        return true;
    }
}

