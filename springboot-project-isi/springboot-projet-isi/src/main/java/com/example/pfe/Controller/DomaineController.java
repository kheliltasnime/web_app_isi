package com.example.pfe.Controller;

import com.example.pfe.Dto.domaine.RequestDomaine;
import com.example.pfe.Dto.domaine.ResponseDomaine;
import com.example.pfe.Service.DomaineService;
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
@RequestMapping("api/arsii/domaine")
@RequiredArgsConstructor
public class DomaineController {
    @Autowired
    private DomaineService domaineService;

    @GetMapping("")
    public ResponseEntity<List<ResponseDomaine>> getAllDomaine(){
        List<ResponseDomaine> reservations = domaineService.getAllDomaine();
        return ResponseEntity.ok(reservations);
    }

    @PostMapping("")
    public ResponseEntity<Object> addDomaine(@RequestBody @Valid RequestDomaine request){
        domaineService.createDomaine(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseDomaine> getDomaineById(@PathVariable Long id){
        return  ResponseEntity.ok(domaineService.getDomaineById(id));
    }

    @PutMapping(value ="{id}")
    public ResponseEntity<Object> updateDomaine(
            @PathVariable(name = "id") Long id,
            @RequestBody @Valid RequestDomaine request){
        domaineService.updateDomaine(id,request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(
                Collections.singletonMap("message","updated success !")
        );
    }

    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteDomaine (@PathVariable Long id){
        boolean deleteDomaine = domaineService.deleteDomaine(id);
        if (deleteDomaine){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }


}

