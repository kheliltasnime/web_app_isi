import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StructRegionale } from '../model/StructRegionale';

@Injectable({
  providedIn: 'root'
})
export class StructRegionaleService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllStructRegionale(){
    return this.httpclient.get<StructRegionale[]>(this.baseUrl+'/structRegionale');
  }

  deleteStructRegionale(id: number){
    return this.httpclient.delete(this.baseUrl+'/structRegionale/' + id);
  }

  addStructRegionale(structRegionale : StructRegionale) {
    return this.httpclient.post(this.baseUrl + '/structRegionale',structRegionale);
  }

  getStructRegionaleById(id : number){
    return this.httpclient.get<StructRegionale>(this.baseUrl + '/structRegionale/' +id );
  }

}
