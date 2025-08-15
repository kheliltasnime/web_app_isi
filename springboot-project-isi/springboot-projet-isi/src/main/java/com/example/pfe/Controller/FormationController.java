package com.example.pfe.Controller;

import com.example.pfe.Dto.formation.RequestFormation;
import com.example.pfe.Dto.formation.RequestFormationUpdate;
import com.example.pfe.Dto.formation.ResponseFormation;
import com.example.pfe.Service.FormationService;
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
@RequestMapping("api/arsii/formation")
@RequiredArgsConstructor
public class FormationController {
    @Autowired
    private FormationService formationService;

    @GetMapping("")
    public ResponseEntity<List<ResponseFormation>> getAllFormation(){
        List<ResponseFormation> formation = formationService.getAllFormation();
        return ResponseEntity.ok(formation);
    }
    @PostMapping("")
    public ResponseEntity<Object> addFormation(@RequestBody @Valid RequestFormation request){
        formationService.createFormation(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseFormation> getFormationById(@PathVariable Long id){
        return  ResponseEntity.ok(formationService.getFormationById(id));
    }
    @PutMapping(value ="{id}")
    public ResponseEntity<Object> updateFormation(
            @PathVariable(name = "id") Long id,
            @RequestBody @Valid RequestFormationUpdate request){
        formationService.updateFormation(id,request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(
                Collections.singletonMap("message","updated success !")
        );
    }
    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteFormation (@PathVariable Long id){
        boolean deleteFormation = formationService.deleteFormation(id);
        if (deleteFormation){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }
    
}
