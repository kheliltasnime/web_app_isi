import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StructCentrale } from '../model/StructCentrale';

@Injectable({
  providedIn: 'root'
})
export class StructCentraleService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllStructCentrale(){
    return this.httpclient.get<StructCentrale[]>(this.baseUrl+'/structCentrale');
  }

  deleteStructCentrale(id: number){
    return this.httpclient.delete(this.baseUrl+'/structCentrale/' + id);
  }

  addStructCentrale(structCentrale : StructCentrale) {
    return this.httpclient.post(this.baseUrl + '/structCentrale',structCentrale);
  }

  getStructCentraleById(id : number){
    return this.httpclient.get<StructCentrale>(this.baseUrl + '/structCentrale/' +id );
  }

}
