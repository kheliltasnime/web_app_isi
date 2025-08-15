import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Inscription } from '../model/Inscription';

@Injectable({
  providedIn: 'root'
})
export class InscriptionService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllInscription(){
    return this.httpclient.get<Inscription[]>(this.baseUrl+'/inscription');
  }

  deleteInscription(id: number){
    return this.httpclient.delete(this.baseUrl+'/inscription/' + id);
  }

  addInscription(inscription : Inscription) {
    return this.httpclient.post(this.baseUrl + '/inscription',inscription);
  }

  editInscription(id: number,inscription:Inscription){
    return this.httpclient.put(this.baseUrl + '/inscription/' + id, inscription);
  }

  getInscriptionById(id : number){
    return this.httpclient.get<Inscription>(this.baseUrl + '/inscription/' +id );
  }

}
