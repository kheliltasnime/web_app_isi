import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormationService } from '../../services/Formation.service';
import { ParticipantService } from '../../services/Participant.service';
import { Chart, registerables } from 'chart.js';
import { InscriptionService } from '../../services/inscription.service';
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser = {
    nom: '',
    prenom: '',
    role: ''
  };

  upcomingTrainings = {
    count: 0,
    nextDate: null as Date | null
  };

  showCalendar = false;
  currentMonth = new Date();
  dayNames = ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'];
  calendarDays: (Date | null)[] = [];

  // Dans la section des variables
  budgetAlerts: any[] = [];
  domainBudgets: {[key: string]: number} = {
    'Informatique': 30000,
    'Commerce': 150000,
    'Marketing': 4000,
    'Compatbilite': 15000,
    'Vente': 15000,
  };

  // Variables pour les stats
  totalFormations = 0;
  totalFormations2025 = 0;
  totalParticipants = 0;
  totalBudget2025 = 0;
  mostPopularDomain = '';
  budgetUtilise = 68450;
  budgetTotal = 120000;
  selectedDate: Date | null = null;
  
  participantStats: any[] = [];
  participantInscriptionChart: any;
  participantAlerts: any[] = [];

  // Variables pour les stats par domaine
  domainStats: any[] = [];
  domainEvolutionChart: any;
  domainDistributionChart: any;
  selectedDomainForEvolution: string = '';
  yearRange: number[] = [2020, 2021, 2022, 2023, 2024, 2025];
  
  upcomingFormations: any[] = [];
  
  // Dans votre composant
  upcomingTrainingAlerts = [
    {
      titre: "Formation Angular Avancé",
      daysUntil: 3,
      date: new Date(2025, 4, 31)
    },
    {
      titre: "Atelier Sécurité Informatique",
      daysUntil: 7,
      date: new Date(2025, 5, 5)
    }
  ];

  unconfirmedTrainerAlerts = [
    {
      formateur: "Jean Dupont",
      formation: "Formation React",
      daysSinceInvitation: 5
    }
  ];

  pendingValidationAlerts = [
    {
      structure: "Département Marketing",
      formation: "Formation Communication",
      participantsCount: 3
    },
    {
      structure: "Service IT",
      formation: "Formation DevOps",
      participantsCount: 2
    }
  ];

  get totalAlerts(): number {
    return this.upcomingTrainingAlerts.length + 
           this.unconfirmedTrainerAlerts.length + 
           this.pendingValidationAlerts.length +
           this.participantAlerts.length;
  }

  constructor(
    private authService: AuthService,
    private formationService: FormationService,
    private participantService: ParticipantService,
    private inscriptionService: InscriptionService
  ) { }

  ngOnInit(): void {
    this.loadCurrentUser();
    this.loadFormationsData();
    this.loadParticipantsData();
    this.generateCalendar();
    this.loadParticipantInscriptionStats();
  }

  calculateDuration(startDate: string | Date, endDate: string | Date): number {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }
  
  selectDate(date: Date): void {
    this.selectedDate = date;
  }

  loadCurrentUser(): void {
    this.authService.getCurrentUser().subscribe(user => {
      if (user) {
        this.currentUser = {
          nom: user.nom || '',
          prenom: user.prenom || localStorage.getItem('prenom') || '',
          role: user.role || localStorage.getItem('role') || ''
        };
      } else {
        this.currentUser = {
          nom: '',
          prenom: localStorage.getItem('prenom') || '',
          role: localStorage.getItem('role') || 'Utilisateur'
        };
      }
    });
  }

  loadFormationsData(): void {
    this.formationService.getAllFormation().subscribe(formations => {
      this.totalFormations = formations.length;
      
      const formations2025 = formations.filter(f => {
        if (!f.datedebut) return false;
        const dateDebut = new Date(f.datedebut);
        return dateDebut.getFullYear() === 2025;
      });
      this.totalFormations2025 = formations2025.length;
      this.totalBudget2025 = formations2025.reduce((sum, formation) => sum + (formation.budget || 0), 0);
      
      // Statistiques par domaine
      const domainCounts: {[key: string]: number} = {};
      const domainEvolution: {[key: string]: {[key: number]: number}} = {};
      
      formations.forEach(formation => {
        if (formation.domaine?.libelle) {
          const domaineLibelle = formation.domaine.libelle;
          
          // Comptage global
          domainCounts[domaineLibelle] = (domainCounts[domaineLibelle] || 0) + 1;
          
          // Initialiser l'objet d'évolution si nécessaire
          if (!domainEvolution[domaineLibelle]) {
            domainEvolution[domaineLibelle] = {};
            this.yearRange.forEach(year => {
              domainEvolution[domaineLibelle][year] = 0;
            });
          }
          
          // Compter par année si la date existe
          if (formation.datedebut) {
            const year = new Date(formation.datedebut).getFullYear();
            if (this.yearRange.includes(year)) {
              domainEvolution[domaineLibelle][year]++;
            }
          }
        }
      });
      
      // Préparation des données pour l'affichage
      this.domainStats = Object.entries(domainCounts).map(([domain, count]) => {
        return {
          domain,
          count,
          evolution: this.yearRange.map(year => domainEvolution[domain]?.[year] || 0)
        };
      });
      
      // Trouver le domaine le plus populaire
      let maxCount = 0;
      let popularDomain = '';
      Object.entries(domainCounts).forEach(([domain, count]) => {
        if (count > maxCount) {
          maxCount = count;
          popularDomain = domain;
        }
      });
      
      this.mostPopularDomain = popularDomain || 'Aucun';
      this.calculateUpcomingTrainings(formations);
      
      // Initialiser les graphiques
      if (this.domainStats.length > 0) {
        this.selectedDomainForEvolution = this.domainStats[0].domain;
        this.initDomainEvolutionChart();
        this.initDomainDistributionChart();
      }
      this.calculateBudgetAlerts();
    });
  }

  initDomainDistributionChart(): void {
    if (this.domainDistributionChart) {
      this.domainDistributionChart.destroy();
    }
    
    const ctx = document.getElementById('domainDistributionChart') as HTMLCanvasElement;
    const backgroundColors = [
      '#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b', 
      '#858796', '#5a5c69', '#3a3b45', '#2e59d9', '#17a673'
    ];
    
    // Préparation des données avec typage explicite
    const labels: string[] = this.domainStats.map(d => d.domain);
    const data: number[] = this.domainStats.map(d => d.count);
    
    this.domainDistributionChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: backgroundColors.slice(0, this.domainStats.length),
          hoverBackgroundColor: backgroundColors.slice(0, this.domainStats.length),
          hoverBorderColor: "rgba(234, 236, 244, 1)",
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              usePointStyle: true,
              padding: 20
            }
          },
          tooltip: {
            callbacks: {
              label: (context: any) => {
                const label = context.label || '';
                const value = Number(context.raw) || 0;
                const total = (context.dataset.data as number[]).reduce((a, b) => a + b, 0);
                const percentage = Math.round((value / total) * 100);
                return `${label}: ${value} (${percentage}%)`;
              }
            }
          }
        },
        cutout: '70%',
      }
    });
  }
  
  calculateUpcomingTrainings(formations: any[]): void {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
  
    this.upcomingFormations = formations.filter(formation => {
      if (!formation.dateDebut && !formation.datedebut) return false;
  
      const dateStr = formation.dateDebut || formation.datedebut;
      try {
        const formationDate = new Date(dateStr);
        if (isNaN(formationDate.getTime())) return false;
        formationDate.setHours(0, 0, 0, 0);
        
        // Ajout du console.log pour la date de fin
        if (formation.dateFin) {
          console.log('Date de fin trouvée:', formation.dateFin, 'pour la formation:', formation.nom);
        } else if (formation.datefin) {
          console.log('Date de fin trouvée (datefin):', formation.datefin, 'pour la formation:', formation.nom);
        } else {
          console.log('Aucune date de fin trouvée pour la formation:', formation.nom);
        }
        
        return formationDate >= today;
      } catch (e) {
        return false;
      }
    });
  
    this.upcomingFormations.sort((a, b) => {
      const dateA = new Date(a.dateDebut || a.datedebut).getTime();
      const dateB = new Date(b.dateDebut || b.datedebut).getTime();
      return dateA - dateB;
    });
  
    this.upcomingTrainings.count = this.upcomingFormations.length;
    this.upcomingTrainings.nextDate = this.upcomingFormations.length > 0 ? 
      new Date(this.upcomingFormations[0].dateDebut || this.upcomingFormations[0].datedebut) : null;
    
    this.generateCalendar();
  }
  
  hasTraining(day: Date | null): boolean {
    if (!day) return false;
    
    day = new Date(day); // Crée une nouvelle instance pour éviter les effets de bord
    day.setHours(0, 0, 0, 0);
    
    return this.upcomingFormations.some(formation => {
        const dateDebut = formation.dateDebut ? new Date(formation.dateDebut) : 
                         formation.datedebut ? new Date(formation.datedebut) : null;
        
        if (!dateDebut) return false;
        
        dateDebut.setHours(0, 0, 0, 0);
        
        // Gestion de la date de fin
        let dateFin = dateDebut; // Par défaut = date de début si pas de date de fin
        if (formation.dateFin) {
            dateFin = new Date(formation.dateFin);
            dateFin.setHours(0, 0, 0, 0);
        } else if (formation.datefin) {
            dateFin = new Date(formation.datefin);
            dateFin.setHours(0, 0, 0, 0);
        }
        
        return day!.getTime() >= dateDebut.getTime() && 
               day!.getTime() <= dateFin.getTime();
    });
}
  
isTrainingStart(day: Date | null): boolean {
  if (!day) return false;
  
  day = new Date(day);
  day.setHours(0, 0, 0, 0);
  
  return this.upcomingFormations.some(formation => {
      const dateDebut = formation.dateDebut ? new Date(formation.dateDebut) : 
                       formation.datedebut ? new Date(formation.datedebut) : null;
      
      if (!dateDebut) return false;
      
      dateDebut.setHours(0, 0, 0, 0);
      return day!.getTime() === dateDebut.getTime();
  });
}

isTrainingEnd(day: Date | null): boolean {
  if (!day) return false;
  
  day = new Date(day);
  day.setHours(0, 0, 0, 0);
  
  return this.upcomingFormations.some(formation => {
      // On vérifie d'abord si on a une date de fin
      const dateFin = formation.dateFin ? new Date(formation.dateFin) : 
                     formation.datefin ? new Date(formation.datefin) : null;
      
      if (!dateFin) return false;
      
      dateFin.setHours(0, 0, 0, 0);
      return day!.getTime() === dateFin.getTime();
  });
}
  
getFormationsForDay(day: Date | null): any[] {
  if (!day) return [];
  
  day = new Date(day);
  day.setHours(0, 0, 0, 0);
  
  return this.upcomingFormations.filter(formation => {
      const dateDebut = formation.dateDebut ? new Date(formation.dateDebut) : 
                       formation.datedebut ? new Date(formation.datedebut) : null;
      
      if (!dateDebut) return false;
      
      dateDebut.setHours(0, 0, 0, 0);
      
      // Gestion de la date de fin
      let dateFin = dateDebut; // Par défaut = date de début si pas de date de fin
      if (formation.dateFin) {
          dateFin = new Date(formation.dateFin);
          dateFin.setHours(0, 0, 0, 0);
      } else if (formation.datefin) {
          dateFin = new Date(formation.datefin);
          dateFin.setHours(0, 0, 0, 0);
      }
      
      return day!.getTime() >= dateDebut.getTime() && 
             day!.getTime() <= dateFin.getTime();
  });
}
  
  loadParticipantsData(): void {
    this.participantService.getAllParticipant().subscribe(participants => {
      this.totalParticipants = participants.length;
    });
  }

  formatDate(date: Date | null): string {
    if (!date) return 'Aucune formation prévue';
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  get budgetPercentage(): number {
    return Math.round((this.budgetUtilise / this.budgetTotal) * 100);
  }

  toggleCalendar() {
    this.showCalendar = !this.showCalendar;
    if (this.showCalendar) {
      this.generateCalendar();
    }
  }

  generateCalendar() {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const firstDayIndex = firstDay.getDay();
    const lastDayIndex = lastDay.getDay();
    
    this.calendarDays = [];
    
    for (let i = 0; i < firstDayIndex; i++) {
      this.calendarDays.push(null);
    }
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
      this.calendarDays.push(new Date(year, month, i));
    }
    
    for (let i = lastDayIndex; i < 6; i++) {
      this.calendarDays.push(null);
    }
  }

  prevMonth() {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1,
      1
    );
    this.generateCalendar();
  }

  nextMonth() {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      1
    );
    this.generateCalendar();
  }

  isToday(day: Date | null): boolean {
    if (!day) return false;
    const today = new Date();
    return day.getDate() === today.getDate() && 
           day.getMonth() === today.getMonth() && 
           day.getFullYear() === today.getFullYear();
  }


  isTrainingInProgress(day: Date | null): boolean {
    if (!day) return false;
    
    return this.upcomingFormations.some(formation => {
      const dateDebut = new Date(formation.dateDebut || formation.datedebut);
      const dateFin = formation.dateFin ? new Date(formation.dateFin) : dateDebut;
      
      dateDebut.setHours(0, 0, 0, 0);
      dateFin.setHours(0, 0, 0, 0);
      day.setHours(0, 0, 0, 0);
      
      return day > dateDebut && day < dateFin;
    });
  }

  initDomainEvolutionChart(): void {
    if (this.domainEvolutionChart) {
      this.domainEvolutionChart.destroy();
    }
    
    const selectedDomain = this.domainStats.find(d => d.domain === this.selectedDomainForEvolution);
    if (!selectedDomain) return;
    
    const ctx = document.getElementById('domainEvolutionChart') as HTMLCanvasElement;
    
    this.domainEvolutionChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.yearRange.map(y => y.toString()),
        datasets: [{
          label: `Nombre de formations en ${this.selectedDomainForEvolution}`,
          data: selectedDomain.evolution,
          borderColor: '#4e73df',
          backgroundColor: 'rgba(78, 115, 223, 0.05)',
          pointBackgroundColor: '#4e73df',
          pointBorderColor: '#fff',
          pointHoverRadius: 5,
          pointHoverBackgroundColor: '#4e73df',
          pointHoverBorderColor: '#fff',
          pointHitRadius: 10,
          pointBorderWidth: 2,
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
          },
          tooltip: {
            mode: 'index',
            intersect: false,
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    });
  }

  onDomainChange(): void {
    this.initDomainEvolutionChart();
  }

  calculateBudgetAlerts(): void {
    this.budgetAlerts = [];
    
    this.formationService.getAllFormation().subscribe(formations => {
      // Étape 1: Collecter tous les domaines uniques des formations
      const allDomains = new Set<string>();
      formations.forEach(formation => {
        if (formation.domaine?.libelle) {
          allDomains.add(formation.domaine.libelle);
        }
      });
  
      // Étape 2: Calculer le budget utilisé par domaine
      const domainBudgetUsed: {[key: string]: number} = {};
      Array.from(allDomains).forEach(domain => {
        domainBudgetUsed[domain] = 0;
      });
  
      formations.forEach(formation => {
        if (formation.domaine?.libelle && formation.budget) {
          domainBudgetUsed[formation.domaine.libelle] += formation.budget;
        }
      });
  
      // Étape 3: Générer les alertes pour TOUS les domaines
      Array.from(allDomains).forEach(domain => {
        const used = domainBudgetUsed[domain] || 0;
        const allocated = this.domainBudgets[domain] || 0; // Utilise 0 si non défini
        const percentage = allocated > 0 ? Math.round((used / allocated) * 100) : 0;
  
        let status = 'success';
        if (percentage > 100) {
          status = 'danger';
        } else if (percentage > 80) {
          status = 'warning';
        }
  
        this.budgetAlerts.push({
          domain,
          used,
          allocated,
          percentage,
          status
        });
      });
  
      // Optionnel: Trier les alertes par domaine
      this.budgetAlerts.sort((a, b) => a.domain.localeCompare(b.domain));
    });
  }

  loadParticipantInscriptionStats(): void {
    this.participantService.getAllParticipant().subscribe(participants => {
      this.formationService.getAllFormation().subscribe(formations => {
        // 1. Filtrer les formations de 2025 et extraire les titres
        const formations2025Titres = formations
          .filter(f => {
            const dateDebut = f.datedebut ? new Date(f.datedebut) : null;
            return dateDebut && dateDebut.getFullYear() === 2025;
          })
          .map(f => f.titre)
          .filter(titre => titre); // Filtrer les titres vides
  
        // 2. Récupérer toutes les inscriptions
        this.inscriptionService.getAllInscription().subscribe(inscriptions => {
          // 3. Filtrer les inscriptions pour 2025 en comparant les titres
          const inscriptions2025 = inscriptions.filter(inscription => {
            return inscription.formation && 
                   inscription.formation.titre &&
                   formations2025Titres.includes(inscription.formation.titre);
          });
  
          // 4. Compter les inscriptions par participant
          this.participantStats = participants.map(participant => {
            const inscriptionsCount = inscriptions2025.filter(inscription => 
              inscription.participant?.prenom === participant.prenom
            ).length;
  
            return {
              participant,
              count: inscriptionsCount,
              status: inscriptionsCount === 0 ? 'warning' : 
                     inscriptionsCount > 5 ? 'danger' : 'success'
            };
          });
  
          // 5. Générer les alertes
          this.participantAlerts = this.participantStats
            .filter(p => p.status !== 'success')
            .sort((a, b) => b.count - a.count);
  
          // 6. Initialiser le graphique
          this.initParticipantInscriptionChart();
        });
      });
    });
  }

  initParticipantInscriptionChart(): void {
    if (this.participantInscriptionChart) {
      this.participantInscriptionChart.destroy();
    }
    
    // Préparer les données pour le graphique
    const participantNames = this.participantStats.map(p => 
      `${p.participant.prenom} ${p.participant.nom}`.substring(0, 15)
    );
    const inscriptionCounts = this.participantStats.map(p => p.count);
    const backgroundColors = this.participantStats.map(p => 
      p.status === 'danger' ? '#e74a3b' : 
      p.status === 'warning' ? '#f6c23e' : '#1cc88a'
    );
  
    const ctx = document.getElementById('participantInscriptionChart') as HTMLCanvasElement;
    
    this.participantInscriptionChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: participantNames,
        datasets: [{
          label: 'Nombre de formations en 2025',
          data: inscriptionCounts,
          backgroundColor: backgroundColors,
          borderColor: backgroundColors,
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const participant = this.participantStats[context.dataIndex];
                return `${participant.participant.prenom} ${participant.participant.nom}: ${context.raw} formation(s)`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Nombre de formations'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Participants'
            }
          }
        }
      }
    });
  }
}