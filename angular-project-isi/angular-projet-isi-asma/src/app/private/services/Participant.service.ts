import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Participant } from '../model/Participant';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ParticipantService {

  baseUrl = 'http://localhost:8084/api/arsii';

  constructor(private httpclient: HttpClient) { }

  getAllParticipant(){
    return this.httpclient.get<Participant[]>(this.baseUrl+'/participant');
  }

  deleteParticipant(id: number){
    return this.httpclient.delete(this.baseUrl+'/participant/' + id);
  }

  addParticipant(participant : Participant) {
    return this.httpclient.post(this.baseUrl + '/participant',participant);
  }

  editParticipant(id: number,participant:Participant){
    return this.httpclient.put(this.baseUrl + '/participant/' + id, participant);
  }

  getParticipantById(id : number){
    return this.httpclient.get<Participant>(this.baseUrl + '/participant/' +id );
  }

  getParticipantByEmail(email: string): Observable<Participant> {
    return this.httpclient.get<Participant>(`${this.baseUrl}/participant/email/${email}`);
  }

}
