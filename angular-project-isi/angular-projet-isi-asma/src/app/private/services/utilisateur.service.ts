import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Utilisateur } from '../model/Utilisateur';
import { Observable } from 'rxjs';
import { PasswordReset } from '../model/PasswordReset';
import { PasswordResetConfirm } from '../model/PasswordResetConfirm';

@Injectable({
  providedIn: 'root'
})
export class UtilisateurService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllUtilisateur(){
    return this.httpclient.get<Utilisateur[]>(this.baseUrl+'/utilisateur');
  }

  deleteUtilisateur(id: number){
    return this.httpclient.delete(this.baseUrl+'/utilisateur/' + id);
  }

  addUtilisateur(utilisateur : Utilisateur) {
    return this.httpclient.post(this.baseUrl + '/utilisateur',utilisateur);
  }

  editUtilisateur(id: number,utilisateur:Utilisateur){
    return this.httpclient.put(this.baseUrl + '/utilisateur/' + id, utilisateur);
  }

  getUtilisateurById(id : number){
    return this.httpclient.get<Utilisateur>(this.baseUrl + '/utilisateur/' +id );
  }
  login(email: string, password: string): Observable<any> {
    const loginData = { email, password }; 
    return this.httpclient.post<any>(`${this.baseUrl}/utilisateur/login`, loginData);
  }
  
  getUtilisateurByEmail(email: string): Observable<Utilisateur> {
    return this.httpclient.get<Utilisateur>(`${this.baseUrl}/utilisateur/email/${email}`);
  }

  changePassword(email: string, currentPassword: string, newPassword: string): Observable<any> {
    let params = new HttpParams()
      .set('email', email)
      .set('currentPassword', currentPassword)
      .set('newPassword', newPassword);

    return this.httpclient.post(`${this.baseUrl}/utilisateur/change-password`, {}, { params, responseType: 'text' });
  }

  resetPassword(data: { email: string }): Observable<any> {
    return this.httpclient.post(`${this.baseUrl}/utilisateur/reset-password`, data, { responseType: 'text' });
  }

  resetPasswordConfirm(data: PasswordResetConfirm): Observable<any> {
    return this.httpclient.post(`${this.baseUrl}/utilisateur/reset-password/confirm`, data, { responseType: 'text' });
  }

}
