package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.structure.RequestStructRegionale;
import com.example.pfe.Dto.structure.ResponseStructRegionale;
import com.example.pfe.Entities.structure.StructRegionale;
import com.example.pfe.Repository.StructRegionaleRepository;
import com.example.pfe.Service.StructRegionaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class StructRegionaleServiceImpl implements StructRegionaleService {
    @Autowired
    private StructRegionaleRepository structRegionaleRepository;


    @Override
    public List<ResponseStructRegionale> getAllStructRegionale() {
        List<StructRegionale> structRegionale = structRegionaleRepository.findAll();
        List<ResponseStructRegionale> userFormated = new ArrayList<>();
        for (StructRegionale structRegionale1 : structRegionale){
            ResponseStructRegionale member = ResponseStructRegionale.makeStructRegionale(structRegionale1);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createStructRegionale(RequestStructRegionale structRegionaleRequest) {
        StructRegionale structRegionale = StructRegionale.builder()
                .id(structRegionaleRequest.getId())
                .region(structRegionaleRequest.getRegion())
                .build();
        structRegionaleRepository.save(structRegionale);
    }

    @Override
    public ResponseStructRegionale getStructRegionaleById(Long id) {
        Optional<StructRegionale> structRegionale = structRegionaleRepository.findById(id);
        return ResponseStructRegionale.makeStructRegionale((structRegionale.get()));
    }



    @Override
    public Boolean deleteStructRegionale(Long id) {
        if (!structRegionaleRepository.existsById(id)) {
            return false;
        }
        structRegionaleRepository.deleteById(id);
        return true;
    }
}


