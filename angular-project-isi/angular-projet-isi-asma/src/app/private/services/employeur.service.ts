import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employeur } from '../model/employeur';

@Injectable({
  providedIn: 'root'
})
export class EmployeurService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllEmployeur(){
    return this.httpclient.get<Employeur[]>(this.baseUrl+'/employeur');
  }

  deleteEmployeur(id: number){
    return this.httpclient.delete(this.baseUrl+'/employeur/' + id);
  }

  addEmployeur(employeur : Employeur) {
    return this.httpclient.post(this.baseUrl + '/employeur',employeur);
  }

  getEmployeurById(id : number){
    return this.httpclient.get<Employeur>(this.baseUrl + '/employeur/' +id );
  }

}
