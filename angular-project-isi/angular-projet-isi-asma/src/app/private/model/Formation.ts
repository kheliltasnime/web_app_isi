import { Domaine } from "./Domaine";

export interface Formation{
    id? : number;
    titre? : string;
    annee? : number;
    datedebut? : string;
    datefin? : string;
    duree? : number;
    budget? : number;
    domaine: {  // Corrigez de "doamine" à "domaine"
        libelle: '';
        // autres propriétés du domaine si elles existent
      } | null;
}