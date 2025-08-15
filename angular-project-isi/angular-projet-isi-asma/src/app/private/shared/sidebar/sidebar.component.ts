import { animate, keyframes, style, transition, trigger } from '@angular/animations';
import { Component, Output, EventEmitter, OnInit, HostListener } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

interface SideNavToggle {
  screenWidth: number;
  collapsed: boolean;
}

export interface InavbarData {
  path: string;
  icon: string;
  title: string;
  roles: string[];
  expanded?: boolean;
  items?: InavbarData[];
}

export const navbarData: InavbarData[] = [
  { 
    path: '/dashboard', 
    title: 'Dashboard', 
    icon: 'fal fa-chart-pie',
    roles: ['ADMIN', 'UTILISATEUR', 'RESPONSABLE'] 
  },
  { 
    path: '/utilisateur', 
    title: 'Utilisateur', 
    icon: 'fal fa-user',
    roles: ['ADMIN'] 
  },
  { 
    path: '#', 
    title: 'Administration', 
    icon: 'fal fa-cog',
    roles: ['ADMIN'],
    expanded: false,
    items: [
      {
        path: '/domaine',
        title: 'Domaines',
        icon: 'fal fa-layer-group',
        roles: ['ADMIN']
      },
      {
        path: '/structCentrale',
        title: 'Structure Centrale',
        icon: 'fal fa-sitemap',
        roles: ['ADMIN']
      },
      {
        path: '/structRegionale',
        title: 'Structure Régionale',
        icon: 'fal fa-map-marked-alt',
        roles: ['ADMIN']
      },
      {
        path: '/profil',
        title: 'Profils',
        icon: 'fal fa-id-card',
        roles: ['ADMIN']
      },
      { 
        path: '/employeur', 
        title: 'Employeur', 
        icon: 'fal fa-briefcase',
        roles: ['ADMIN'] 
      }
    ]
  },
  { 
    path: '/formation', 
    title: 'Formation', 
    icon: 'fal fa-graduation-cap',
    roles: ['ADMIN', 'UTILISATEUR'] 
  },
  { 
    path: '/participant', 
    title: 'Participant', 
    icon: 'fal fa-user-friends',
    roles: ['ADMIN', 'UTILISATEUR'] 
  },
  { 
    path: '/inscription', 
    title: 'Inscription', 
    icon: 'fas fa-user-plus',
    roles: ['ADMIN', 'UTILISATEUR'] 
  },
  { 
    path: '/formateur', 
    title: 'Formateur', 
    icon: 'fal fa-chalkboard-teacher',
    roles: ['ADMIN', 'UTILISATEUR'] 
  }
];

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({opacity: 0}),
        animate('350ms', style({opacity: 1}))
      ]),
      transition(':leave', [
        style({opacity: 1}),
        animate('350ms', style({opacity: 0}))
      ])
    ]),
    trigger('rotate', [
      transition(':enter', [
        animate('1000ms',
          keyframes([
            style({transform: 'rotate(0deg)', offset: '0'}),
            style({transform: 'rotate(2turn)', offset: '1'}),
          ])
        )
      ])
    ])
  ]
})
export class SidebarComponent implements OnInit {
  @Output() onToggleSideNav: EventEmitter<SideNavToggle> = new EventEmitter();
  collapsed = false;
  screenWidth = 0;
  navData = navbarData;
  currentRole: string | null = null;

  constructor(private service: AuthService, private router: Router) {}

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = window.innerWidth;
    if (this.screenWidth <= 768) {
      this.collapsed = false;
      this.onToggleSideNav.emit({collapsed: this.collapsed, screenWidth: this.screenWidth});
    }
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.currentRole = this.service.getRole();
  }

  toggleCollapse(): void {
    this.collapsed = !this.collapsed;
    this.onToggleSideNav.emit({collapsed: this.collapsed, screenWidth: this.screenWidth});
  }

  closeSidenav(): void {
    this.collapsed = false;
    this.onToggleSideNav.emit({collapsed: this.collapsed, screenWidth: this.screenWidth});
  }

  shouldDisplayItem(item: InavbarData): boolean {
    if (item.items) {
      return item.items.some(subItem => this.shouldDisplayItem(subItem));
    }
    return item.roles.includes(this.currentRole || '');
  }

  toggleItem(item: InavbarData): void {
    if (this.collapsed && item.items) {
      item.expanded = !item.expanded;
    }
  }

  isAnyChildActive(item: InavbarData): boolean {
    if (!item.items) return false;
    return item.items.some(subItem => 
      this.router.isActive(subItem.path, false) || 
      (subItem.items && this.isAnyChildActive(subItem))
    );
  }

  logout(): void {
    this.service.logout();
    this.router.navigateByUrl('/login');
  }
  
}