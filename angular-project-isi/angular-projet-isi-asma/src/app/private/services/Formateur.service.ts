import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Formateur } from '../model/Formateur';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FormateurService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllFormateur(){
    return this.httpclient.get<Formateur[]>(this.baseUrl+'/formateur');
  }

  deleteFormateur(id: number){
    return this.httpclient.delete(this.baseUrl+'/formateur/' + id);
  }

  addFormateur(formateur : Formateur) {
    return this.httpclient.post(this.baseUrl + '/formateur',formateur);
  }

  editFormateur(id: number,formateur:Formateur){
    return this.httpclient.put(this.baseUrl + '/formateur/' + id, formateur);
  }

  getFormateurById(id : number){
    return this.httpclient.get<Formateur>(this.baseUrl + '/formateur/' +id );
  }

  getFormateurByEmail(email: string): Observable<Formateur> {
    return this.httpclient.get<Formateur>(`${this.baseUrl}/formateur/email/${email}`);
  }

}
