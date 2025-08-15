import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Domaine } from '../model/Domaine';

@Injectable({
  providedIn: 'root'
})
export class DomaineService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllDomaine(){
    return this.httpclient.get<Domaine[]>(this.baseUrl+'/domaine');
  }

  deleteDomaine(id: number){
    return this.httpclient.delete(this.baseUrl+'/domaine/' + id);
  }

  addDomaine(domaine : Domaine) {
    return this.httpclient.post(this.baseUrl + '/domaine',domaine);
  }

  getDomaineById(id : number){
    return this.httpclient.get<Domaine>(this.baseUrl + '/domaine/' +id );
  }

}
