package com.example.pfe.ServiceImpl;

import com.example.pfe.Dto.Utilisateur.RequestUtilisateur;
import com.example.pfe.Dto.Utilisateur.RequestUtilisateurUpdate;
import com.example.pfe.Dto.LoginDTO;
import com.example.pfe.Dto.LoginMessage;
import com.example.pfe.Dto.PasswordResetToken;
import com.example.pfe.Dto.Utilisateur.ResponseUtilisateur;
import com.example.pfe.Entities.Utilisateur;
import com.example.pfe.Repository.PasswordResetTokenRepository;
import com.example.pfe.Repository.UtilisateurRepository;
import com.example.pfe.Service.EmailService;
import com.example.pfe.Service.UtilisateurService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UtilisateurServiceImpl implements UtilisateurService {
    @Autowired
    private UtilisateurRepository utilisateurRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private EmailService emailService;

    @Override
    public List<ResponseUtilisateur> getAllUtilisateur() {
        List<Utilisateur> utilisateurs = utilisateurRepository.findAll();
        List<ResponseUtilisateur> userFormated = new ArrayList<>();
        for (Utilisateur user : utilisateurs) {
            ResponseUtilisateur member = ResponseUtilisateur.makeUtilisateur(user);
            userFormated.add(member);
        }
        return userFormated;
    }

    @Override
    public void createUtilisateur(RequestUtilisateur utilisateurRequest) {
        // Vérifiez si un employé avec cet e-mail existe déjà
        Utilisateur existingUtilisateur =utilisateurRepository.findByEmail(utilisateurRequest.getEmail());
        if (existingUtilisateur != null) {
            // Gérer le cas où l'employé existe déjà avec cet e-mail
            // Afficher un message d'erreur
            System.out.println("Utilisateur with email " + utilisateurRequest.getEmail() + " already exists");
            // Vous pouvez également journaliser le message d'erreur dans vos journaux de l'application si nécessaire
            // Log.error("Employee with email " + employeeRequest.getEmail() + " already exists");

            // Arrêtez l'exécution de la méthode
            return;
        }

        // Si l'employé n'existe pas encore, créez-le
        Utilisateur utilisateur = new Utilisateur(
                utilisateurRequest.getId(),
                utilisateurRequest.getLogin(),
                utilisateurRequest.getNom(),
                utilisateurRequest.getPrenom(),
                utilisateurRequest.getTelephone(),
                utilisateurRequest.getEmail(),
                this.passwordEncoder.encode(utilisateurRequest.getPassword()),
                utilisateurRequest.getRole(),
                utilisateurRequest.getStatut()

        );

        utilisateurRepository.save(utilisateur);
    }


    @Override
    public ResponseUtilisateur getUtilisateurById(Long id) {
        Optional<Utilisateur> utilisateur = utilisateurRepository.findById(id);
        return ResponseUtilisateur.makeUtilisateur((utilisateur.get()));
    }

    @Override
    public Optional<Utilisateur> getUtilisateurByEmail(String email) {
        // Utilisez le repository pour rechercher l'employé par e-mail
        return utilisateurRepository.getByEmail(email);
    }

    @Override
    public LoginMessage loginUtilisateur(LoginDTO loginDTO) {
        String msg = "";
        Utilisateur utilisateur1 = utilisateurRepository.findByEmail(loginDTO.getEmail());
        if (utilisateur1 != null) {
            String password = loginDTO.getPassword();
            String storedPassword = utilisateur1.getPassword();
            Boolean isPwdRight = passwordEncoder.matches(password, storedPassword);
            if (isPwdRight) {
                Optional<Utilisateur> utilisateur = utilisateurRepository.findOneByEmailAndPassword(loginDTO.getEmail(), storedPassword);
                if (utilisateur.isPresent()) {
                    return new LoginMessage("login success", true);
                } else {
                    return new LoginMessage("login failed", false);
                }
            } else {
                return new LoginMessage("password not match", false);
            }
        } else {
            return new LoginMessage("email does not match", false);
        }
    }

    @Override
    public Utilisateur updateUtilisateur(Long id, RequestUtilisateurUpdate utilisateurRequest) {
        Utilisateur utilisateur = utilisateurRepository.findById(id).orElseThrow();
        if (utilisateurRequest.getLogin() != null) {
            utilisateur.setLogin(utilisateurRequest.getLogin());
        }
        if (utilisateurRequest.getTelephone() != 00000000) {
            utilisateur.setTelephone(utilisateurRequest.getTelephone());
        }
        if (utilisateurRequest.getPassword() != null) {
            utilisateur.setPassword(utilisateurRequest.getPassword());
        }
        if (utilisateurRequest.getRole() != null) {
            utilisateur.setRole(utilisateurRequest.getRole());
        }
        if (utilisateurRequest.getEmail() != null) {
            utilisateur.setEmail(utilisateurRequest.getEmail());
        }
        if (utilisateurRequest.getStatut() != null) {
            utilisateur.setStatut(utilisateurRequest.getStatut());
        }


        return utilisateurRepository.save(utilisateur);
    }

    @Override
    public Boolean deleteUtilisateur(Long id) {
        if (!utilisateurRepository.existsById(id)) {
            return false;
        }
        utilisateurRepository.deleteById(id);
        return true;
    }

    // EmployeeServiceImpl.java

    @Override
    public void changePassword(String email, String currentPassword, String newPassword) {
        // Retrieve employee by email
        Optional<Utilisateur> optionalUtilisateur = utilisateurRepository.getByEmail(email);
        if (optionalUtilisateur.isPresent()) {
            Utilisateur utilisateur = optionalUtilisateur.get();
            // Check if the provided current password matches the stored password
            if (passwordEncoder.matches(currentPassword, utilisateur.getPassword())) {
                // Update password with the new password
                utilisateur.setPassword(passwordEncoder.encode(newPassword));
                utilisateurRepository.save(utilisateur);
            } else {
                throw new RuntimeException("Incorrect current password.");
            }
        } else {
            throw new RuntimeException("Utilisateur not found for email: " + email);
        }
    }

    @Override
    public void resetPassword(String email) {
        Optional<Utilisateur> utilisateurOpt = utilisateurRepository.getByEmail(email);
        if (utilisateurOpt.isPresent()) {
            Utilisateur utilisateur = utilisateurOpt.get();
            String token = UUID.randomUUID().toString();
            createPasswordResetTokenForUtilisateur(utilisateur, token);
            sendPasswordResetEmail(email, token);
        } else {
            System.out.println("Utilisateur not found with email: " + email);
        }
    }

    @Override
    public void createPasswordResetTokenForUtilisateur(Utilisateur utilisateur, String token) {
        Optional<PasswordResetToken> existingTokenOpt = tokenRepository.findByUtilisateur(utilisateur);
        PasswordResetToken passwordResetToken;

        if (existingTokenOpt.isPresent()) {
            passwordResetToken = existingTokenOpt.get();
            passwordResetToken.setToken(token);
            passwordResetToken.setExpiryDate(LocalDateTime.now().plusHours(24));
        } else {
            passwordResetToken = new PasswordResetToken();
            passwordResetToken.setUtilisateur(utilisateur);
            passwordResetToken.setToken(token);
            passwordResetToken.setExpiryDate(LocalDateTime.now().plusHours(24));
        }

        tokenRepository.save(passwordResetToken);
    }

    private void sendPasswordResetEmail(String email, String token) {
        String[] to = {email};
        String[] cc = {}; // No CC in this case
        String subject = "Password Reset Request";
        String url = "http://localhost:4200/reset-password?token=" + token; // Adjust URL as needed
        String body = "To reset your password, click the link below:\n" + url;

        emailService.sendMail(to, cc, subject, body);
    }

    @Override
    public boolean validatePasswordResetToken(String token) {
        Optional<PasswordResetToken> tokenOpt = tokenRepository.findByToken(token);
        if (tokenOpt.isPresent()) {
            PasswordResetToken resetToken = tokenOpt.get();
            return !resetToken.getExpiryDate().isBefore(LocalDateTime.now());
        }
        return false;
    }

    @Override
    public void updatePassword(String token, String newPassword) {
        Optional<PasswordResetToken> tokenOpt = tokenRepository.findByToken(token);
        if (tokenOpt.isPresent() && validatePasswordResetToken(token)) {
            PasswordResetToken resetToken = tokenOpt.get();
            Utilisateur utilisateur = resetToken.getUtilisateur();
            utilisateur.setPassword(passwordEncoder.encode(newPassword));
            utilisateurRepository.save(utilisateur);
            tokenRepository.delete(resetToken);
        } else {
            throw new RuntimeException("Invalid or expired token.");
        }
    }
}