import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { tap, catchError, switchMap, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient) {}
  login(email: string, password: string): Observable<any> {
    const loginData = { email, password }; 
    return this.http.post<any>('http://localhost:8084/api/arsii/utilisateur/login', loginData)
      .pipe(
        switchMap(result => {
          if (result.message === 'login success') {
            return this.getutilisateurDetails(email).pipe(
              tap(utilisateur => {
                if (utilisateur.statut === 'Active') {
                  this.loggedIn.next(true);
                  localStorage.setItem('role', utilisateur.role);
                  localStorage.setItem('id', utilisateur.id);
                  localStorage.setItem('prenom', utilisateur.prenom);
                  localStorage.setItem('email', utilisateur.email);
                } else {
                  this.loggedIn.next(false);
                  localStorage.clear();
                  throw new Error('Account is inactive');
                }
              }),
              map(() => result) // Retourne le résultat original
            );
          } else {
            return of(result);
          }
        }),
        catchError(error => {
          this.loggedIn.next(false);
          localStorage.clear();
          throw error;
        })
      );
  }

  isLoggedIn(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  logout(): void {
    localStorage.clear();
    this.loggedIn.next(false);
    console.log("Logged out");
  }

  private getutilisateurDetails(email: string): Observable<any> {
    return this.http.get<any>(`http://localhost:8084/api/arsii/utilisateur/email/${email}`);
  }

  getRole(): string | null {
    // Retrieve the account_type from local storage
    return localStorage.getItem('role');
  }

  getCurrentUser(): Observable<any> {
    const userId = localStorage.getItem('id');
    if (!userId) {
      return of(null);
    }
    return this.http.get<any>(`http://localhost:8084/api/arsii/utilisateur/${userId}`).pipe(
      catchError(error => {
        console.error('Error fetching user data', error);
        return of(null);
      })
    );
  }

  
}
