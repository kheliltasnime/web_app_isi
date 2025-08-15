import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Formation } from '../model/Formation';

@Injectable({
  providedIn: 'root'
})
export class FormationService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllFormation(){
    return this.httpclient.get<Formation[]>(this.baseUrl+'/formation');
  }

  deleteFormation(id: number){
    return this.httpclient.delete(this.baseUrl+'/formation/' + id);
  }

  addFormation(formation : Formation) {
    return this.httpclient.post(this.baseUrl + '/formation',formation);
  }

  editFormation(id: number,formation:Formation){
    return this.httpclient.put(this.baseUrl + '/formation/' + id, formation);
  }

  getFormationById(id : number){
    return this.httpclient.get<Formation>(this.baseUrl + '/formation/' +id );
  }

}
