package com.example.pfe.Service;

import com.example.pfe.Dto.structure.RequestStructCentrale;
import com.example.pfe.Dto.structure.ResponseStructCentrale;

import java.util.List;

public interface StructCentraleService {
    List<ResponseStructCentrale> getAllStructCentrale();
    Boolean deleteStructCentrale(Long id);
    void createStructCentrale(RequestStructCentrale structCentrale);
    ResponseStructCentrale getStructCentraleById(Long id);
}
