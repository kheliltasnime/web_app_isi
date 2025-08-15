import { Employeur } from "./employeur";

export interface Formateur{
    id? : number;
    nom? : string;
    prenom? : string;
    email? : string;
    telephone? : number;
    type?: string;
    employeur: { 
        nomEmployeur: '';
      } | null;
}