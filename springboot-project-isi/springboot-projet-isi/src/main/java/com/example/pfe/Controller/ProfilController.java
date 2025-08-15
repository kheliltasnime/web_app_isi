package com.example.pfe.Controller;

import com.example.pfe.Dto.profil.RequestProfil;
import com.example.pfe.Dto.profil.ResponseProfil;
import com.example.pfe.Service.ProfilService;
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
@RequestMapping("api/arsii/profil")
@RequiredArgsConstructor
public class ProfilController {
    @Autowired
    private ProfilService profilService;

    @GetMapping("")
    public ResponseEntity<List<ResponseProfil>> getAllProfil(){
        List<ResponseProfil> profil = profilService.getAllProfil();
        return ResponseEntity.ok(profil);
    }

    @PostMapping("")
    public ResponseEntity<Object> addProfil(@RequestBody @Valid RequestProfil request){
        profilService.createProfil(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseProfil> getProfilById(@PathVariable Long id){
        return  ResponseEntity.ok(profilService.getProfilById(id));
    }

    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteProfil (@PathVariable Long id){
        boolean deleteProfil = profilService.deleteProfil(id);
        if (deleteProfil){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }


}
