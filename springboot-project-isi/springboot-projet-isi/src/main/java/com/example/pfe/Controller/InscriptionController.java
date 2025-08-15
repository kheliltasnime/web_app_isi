package com.example.pfe.Controller;

import com.example.pfe.Dto.inscription.RequestInscription;
import com.example.pfe.Dto.inscription.RequestInscriptionUpdate;
import com.example.pfe.Dto.inscription.ResponseInscription;
import com.example.pfe.Service.InscriptionService;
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
@RequestMapping("api/arsii/inscription")
@RequiredArgsConstructor
public class InscriptionController {
    @Autowired
    private InscriptionService inscriptionService;

    @GetMapping("")
    public ResponseEntity<List<ResponseInscription>> getAllInscription(){
        List<ResponseInscription> inscription = inscriptionService.getAllInscription();
        return ResponseEntity.ok(inscription);
    }
    @PostMapping("")
    public ResponseEntity<Object> addInscription(@RequestBody @Valid RequestInscription request){
        inscriptionService.createInscription(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseInscription> getInscriptionById(@PathVariable Long id){
        return  ResponseEntity.ok(inscriptionService.getInscriptionById(id));
    }
    @PutMapping(value ="{id}")
    public ResponseEntity<Object> updateInscription(
            @PathVariable(name = "id") Long id,
            @RequestBody @Valid RequestInscriptionUpdate request){
        inscriptionService.updateInscription(id,request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(
                Collections.singletonMap("message","updated success !")
        );
    }
    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteInscription (@PathVariable Long id){
        boolean deleteInscription = inscriptionService.deleteInscription(id);
        if (deleteInscription){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }
}
