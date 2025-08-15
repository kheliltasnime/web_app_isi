export interface Utilisateur{
    id? : number;
    login? : string;
    nom? : string;
    prenom? : string;
    telephone? : number;
    email? : string;
    password? :string;
    role? :string;
    statut? :string;
    createdAt? : Date;
    updatedAt? : Date;
}