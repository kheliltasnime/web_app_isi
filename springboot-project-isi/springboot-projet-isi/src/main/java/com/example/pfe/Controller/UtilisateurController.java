package com.example.pfe.Controller;

import com.example.pfe.Dto.LoginDTO;
import com.example.pfe.Dto.LoginMessage;
import com.example.pfe.Dto.PasswordResetConfirmDTO;
import com.example.pfe.Dto.PasswordResetDTO;
import com.example.pfe.Dto.Utilisateur.RequestUtilisateur;
import com.example.pfe.Dto.Utilisateur.RequestUtilisateurUpdate;
import com.example.pfe.Dto.Utilisateur.ResponseUtilisateur;
import com.example.pfe.Entities.Utilisateur;
import com.example.pfe.Service.UtilisateurService;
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
@RequestMapping("api/arsii/utilisateur")
@RequiredArgsConstructor
public class UtilisateurController {
    @Autowired
    private UtilisateurService utilisateurService;

    @GetMapping("")
    public ResponseEntity<List<ResponseUtilisateur>> getAllUtilisateur(){
        List<ResponseUtilisateur> utilisateurs = utilisateurService.getAllUtilisateur();
        return ResponseEntity.ok(utilisateurs);
    }
    @PostMapping("")
    public ResponseEntity<Object> addUtilisateur(@RequestBody @Valid RequestUtilisateur request){
        utilisateurService.createUtilisateur(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(
                Collections.singletonMap("message","save success !")
        );
    }
    @GetMapping("{id}")
    public ResponseEntity<ResponseUtilisateur> getUtilisateurById(@PathVariable Long id){
        return  ResponseEntity.ok(utilisateurService.getUtilisateurById(id));
    }
    @PutMapping(value ="{id}")
    public ResponseEntity<Object> updateUtilisateur(
            @PathVariable(name = "id") Long id,
            @RequestBody @Valid RequestUtilisateurUpdate request){
        utilisateurService.updateUtilisateur(id,request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(
                Collections.singletonMap("message","updated success !")
        );
    }
    @DeleteMapping(value ="{id}")
    public ResponseEntity<Object> deleteUtilisateur (@PathVariable Long id){
        boolean deleteEmployee = utilisateurService.deleteUtilisateur(id);
        if (deleteEmployee){
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Collections.singletonMap("message","deleted success !"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(
                Collections.singletonMap("message","id does not exsist"));
    }

    @PostMapping(path = "/login")
    public ResponseEntity<?> loginUtilisateur(@RequestBody LoginDTO loginDTO){
        LoginMessage loginMessage = utilisateurService.loginUtilisateur(loginDTO);
        return ResponseEntity.ok(loginMessage);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<?> getUtilisateurByEmail(@PathVariable String email) {
        Optional<Utilisateur> utilisateur = utilisateurService.getUtilisateurByEmail(email);
        if (utilisateur.isPresent()) {
            return new ResponseEntity<>(utilisateur.get(), HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Utilisateur not found for email: " + email, HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/change-password")
    public ResponseEntity<Object> changePassword(@RequestParam String email,
                                                 @RequestParam String currentPassword,
                                                 @RequestParam String newPassword) {
        try {
            // Call service method to change password
            utilisateurService.changePassword(email, currentPassword, newPassword);
            return ResponseEntity.ok("Password changed successfully.");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to change password: " + e.getMessage());
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Object> resetPassword(@RequestBody PasswordResetDTO passwordResetDTO) {
        utilisateurService.resetPassword(passwordResetDTO.getEmail());
        return ResponseEntity.ok("Password reset link sent to your email.");
    }

    @PostMapping("/reset-password/confirm")
    public ResponseEntity<Object> confirmResetPassword(@RequestBody PasswordResetConfirmDTO request) {
        if (utilisateurService.validatePasswordResetToken(request.getToken())) {
            utilisateurService.updatePassword(request.getToken(), request.getNewPassword());
            return ResponseEntity.ok("Password has been reset successfully.");
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid or expired token.");
    }


}
