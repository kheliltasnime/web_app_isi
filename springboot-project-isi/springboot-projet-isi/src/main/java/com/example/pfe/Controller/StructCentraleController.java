package com.example.pfe.Controller;

import com.example.pfe.Dto.structure.RequestStructCentrale;
import com.example.pfe.Dto.structure.ResponseStructCentrale;
import com.example.pfe.Service.StructCentraleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("api/arsii/structCentrale")
@RequiredArgsConstructor
public class StructCentraleController {
    @Autowired
    private StructCentraleService structCentraleService;

    @GetMapping("")
    public ResponseEntity<List<ResponseStructCentrale>> getAllStructCentrale(){
        List<ResponseStructCentrale> reservations = structCentraleService.getAllStructCentrale();
        return ResponseEntity.ok(reservations);
    }

    @PostMapping("")
    public ResponseEntity<Object> addStructCentrale(@RequestBody @Valid RequestStructCentrale request){
        structCentraleService.createStructCentrale(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseStructCentrale> getStructCentraleById(@PathVariable Long id){
        return  ResponseEntity.ok(structCentraleService.getStructCentraleById(id));
    }

    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteStructCentrale (@PathVariable Long id){
        boolean deleteStructCentrale = structCentraleService.deleteStructCentrale(id);
        if (deleteStructCentrale){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }


}
