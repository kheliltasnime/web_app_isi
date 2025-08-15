package com.example.pfe.Controller;

import com.example.pfe.Dto.Participant.RequestParticipant;
import com.example.pfe.Dto.Participant.RequestParticipantUpdate;
import com.example.pfe.Dto.Participant.ResponseParticipant;
import com.example.pfe.Entities.Participant;
import com.example.pfe.Service.ParticipantService;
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
@RequestMapping("api/arsii/participant")
@RequiredArgsConstructor
public class ParticipantController {
    @Autowired
    private ParticipantService participantService;

    @GetMapping("")
    public ResponseEntity<List<ResponseParticipant>> getAllParticipant(){
        List<ResponseParticipant> participant = participantService.getAllParticipant();
        return ResponseEntity.ok(participant);
    }
    @PostMapping("")
    public ResponseEntity<Object> addParticipant(@RequestBody @Valid RequestParticipant request){
        participantService.createParticipant(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseParticipant> getParticipantById(@PathVariable Long id){
        return  ResponseEntity.ok(participantService.getParticipantById(id));
    }
    @PutMapping(value ="{id}")
    public ResponseEntity<Object> updateParticipant(
            @PathVariable(name = "id") Long id,
            @RequestBody @Valid RequestParticipantUpdate request){
        participantService.updateParticipant(id,request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(
                Collections.singletonMap("message","updated success !")
        );
    }
    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteParticipant (@PathVariable Long id){
        boolean deleteParticipant = participantService.deleteParticipant(id);
        if (deleteParticipant){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<?> getParticipantByEmail(@PathVariable String email) {
        Optional<Participant> participant = participantService.getParticipantByEmail(email);
        if (participant.isPresent()) {
            return new ResponseEntity<>(participant.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Participant not found for email: " + email, HttpStatus.NOT_FOUND);
        }
    }

}
