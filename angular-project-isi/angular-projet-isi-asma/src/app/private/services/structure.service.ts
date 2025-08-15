import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Structure } from '../model/Structure';

@Injectable({
  providedIn: 'root'
})
export class StructureService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllStructure(){
    return this.httpclient.get<Structure[]>(this.baseUrl+'/structure');
  }

  deleteStructure(id: number){
    return this.httpclient.delete(this.baseUrl+'/structure/' + id);
  }

  addStructure(Structure : Structure) {
    return this.httpclient.post(this.baseUrl + '/structure',Structure);
  }

  getStructureById(id : number){
    return this.httpclient.get<Structure>(this.baseUrl + '/structure/' +id );
  }

}
