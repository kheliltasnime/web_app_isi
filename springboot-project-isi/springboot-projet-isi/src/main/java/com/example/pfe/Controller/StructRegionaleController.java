package com.example.pfe.Controller;

import com.example.pfe.Dto.structure.RequestStructRegionale;
import com.example.pfe.Dto.structure.ResponseStructRegionale;
import com.example.pfe.Service.StructRegionaleService;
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
@RequestMapping("api/arsii/structRegionale")
@RequiredArgsConstructor
public class StructRegionaleController {
    @Autowired
    private StructRegionaleService structRegionaleService;

    @GetMapping("")
    public ResponseEntity<List<ResponseStructRegionale>> getAllStructRegionale(){
        List<ResponseStructRegionale> reservations = structRegionaleService.getAllStructRegionale();
        return ResponseEntity.ok(reservations);
    }

    @PostMapping("")
    public ResponseEntity<Object> addStructRegionale(@RequestBody @Valid RequestStructRegionale request){
        structRegionaleService.createStructRegionale(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseStructRegionale> getStructRegionaleById(@PathVariable Long id){
        return  ResponseEntity.ok(structRegionaleService.getStructRegionaleById(id));
    }

    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteStructRegionale (@PathVariable Long id){
        boolean deleteStructRegionale = structRegionaleService.deleteStructRegionale(id);
        if (deleteStructRegionale){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }


}
