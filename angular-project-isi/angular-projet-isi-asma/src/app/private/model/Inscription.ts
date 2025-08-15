import { Formation } from "./Formation";
import { Participant } from "./Participant";

export interface Inscription{
    id? : number;
    participant: {
        prenom : '' }| null;
    formation: { 
        titre:'' }| null;
}