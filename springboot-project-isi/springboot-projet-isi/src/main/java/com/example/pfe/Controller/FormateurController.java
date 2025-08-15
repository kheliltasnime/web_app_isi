package com.example.pfe.Controller;

import com.example.pfe.Dto.Formateur.RequestFormateur;
import com.example.pfe.Dto.Formateur.ResponseFormateur;
import com.example.pfe.Dto.Formateur.ResuestFormateurUpdate;
import com.example.pfe.Entities.Formateur;
import com.example.pfe.Service.FormateurService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("api/arsii/formateur")
@RequiredArgsConstructor
public class FormateurController {
    @Autowired
    private FormateurService formateurService;

    @GetMapping("")
    public ResponseEntity<List<ResponseFormateur>> getAllFormateur(){
        List<ResponseFormateur> formateur = formateurService.getAllFormateur();
        return ResponseEntity.ok(formateur);
    }
    @PostMapping("")
    public ResponseEntity<Object> addFormateur(@RequestBody @Valid RequestFormateur request){
        formateurService.createFormateur(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseFormateur> getFormateurById(@PathVariable Long id){
        return  ResponseEntity.ok(formateurService.getFormateurById(id));
    }
    @PutMapping(value ="{id}")
    public ResponseEntity<Object> updateUtilisateur(
            @PathVariable(name = "id") Long id,
            @RequestBody @Valid ResuestFormateurUpdate request){
        formateurService.updateFormateur(id,request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(
                Collections.singletonMap("message","updated success !")
        );
    }
    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteFormateur (@PathVariable Long id){
        boolean deleteFormateur = formateurService.deleteFormateur(id);
        if (deleteFormateur){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<?> getFormateurByEmail(@PathVariable String email) {
        Optional<Formateur> formateur = formateurService.getFormateurByEmail(email);
        if (formateur.isPresent()) {
            return new ResponseEntity<>(formateur.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Formateur not found for email: " + email, HttpStatus.NOT_FOUND);
        }
    }


}
