import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Profile } from '../model/Profile';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllProfile(){
    return this.httpclient.get<Profile[]>(this.baseUrl+'/profil');
  }

  deleteProfile(id: number){
    return this.httpclient.delete(this.baseUrl+'/profil/' + id);
  }

  addProfile(profil : Profile) {
    return this.httpclient.post(this.baseUrl + '/profil',profil);
  }

  getProfileById(id : number){
    return this.httpclient.get<Profile>(this.baseUrl + '/profil/' +id );
  }

}
