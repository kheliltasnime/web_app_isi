import { Profile } from "./Profile";
import { Structure } from "./Structure";

export interface Participant{
    id? : number;
    nom? : string;
    prenom? : string;
    email? : string;
    telephone? : number;
    structCentrale: {  
        libelle: '';
      } | null;
      structRegionale: {  
        region: '';
      } | null;
      profil: {  
        libelle: '';
      } | null;
}