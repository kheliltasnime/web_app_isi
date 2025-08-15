package com.example.pfe.Controller;

import com.example.pfe.Dto.Employeur.RequestEmployeur;
import com.example.pfe.Dto.Employeur.ResponseEmployeur;
import com.example.pfe.Service.EmployeurService;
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
@RequestMapping("api/arsii/employeur")
@RequiredArgsConstructor
public class EmployeurController {
    @Autowired
    private EmployeurService employeurService;

    @GetMapping("")
    public ResponseEntity<List<ResponseEmployeur>> getAllEmployeur(){
        List<ResponseEmployeur> employeur = employeurService.getAllEmployeur();
        return ResponseEntity.ok(employeur);
    }

    @PostMapping("")
    public ResponseEntity<Object> addEmployeur(@RequestBody @Valid RequestEmployeur request){
        employeurService.createEmployeur(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseEmployeur> getEmployeurById(@PathVariable Long id){
        return  ResponseEntity.ok(employeurService.getEmployeurById(id));
    }

    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteEmployeur (@PathVariable Long id){
        boolean deleteEmployeur = employeurService.deleteEmployeur(id);
        if (deleteEmployeur){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }


}

