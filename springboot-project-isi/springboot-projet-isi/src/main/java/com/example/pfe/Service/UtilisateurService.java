package com.example.pfe.Service;


import com.example.pfe.Dto.LoginDTO;
import com.example.pfe.Dto.LoginMessage;
import com.example.pfe.Dto.Utilisateur.RequestUtilisateur;
import com.example.pfe.Dto.Utilisateur.RequestUtilisateurUpdate;
import com.example.pfe.Dto.Utilisateur.ResponseUtilisateur;
import com.example.pfe.Entities.Utilisateur;

import java.util.List;
import java.util.Optional;

public interface UtilisateurService {
    List<ResponseUtilisateur> getAllUtilisateur();
    Boolean deleteUtilisateur(Long id);
    void createUtilisateur(RequestUtilisateur utilisateurRequest);
    Utilisateur updateUtilisateur(Long id, RequestUtilisateurUpdate utilisateurRequest);
    ResponseUtilisateur getUtilisateurById(Long id);
    Optional<Utilisateur> getUtilisateurByEmail(String email);
    // ResponseEmployee getEmployeeByIdwithTask(Long id);
    LoginMessage loginUtilisateur(LoginDTO loginDTO);

    void changePassword(String email, String currentPassword, String newPassword);
    void resetPassword(String email);
    void createPasswordResetTokenForUtilisateur(Utilisateur utilisateur, String token);
    boolean validatePasswordResetToken(String token);
    void updatePassword(String token, String newPassword);
}
