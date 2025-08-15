package com.example.pfe.Service;

import com.example.pfe.Dto.structure.RequestStructRegionale;
import com.example.pfe.Dto.structure.ResponseStructRegionale;

import java.util.List;

public interface StructRegionaleService {
    List<ResponseStructRegionale> getAllStructRegionale();
    Boolean deleteStructRegionale(Long id);
    void createStructRegionale(RequestStructRegionale structRegionale);
    ResponseStructRegionale getStructRegionaleById(Long id);
}
