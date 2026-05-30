"# Training Management System (PFE)

A comprehensive full-stack web application for managing training programs, trainers, participants, and organizational structures. This system is designed to streamline the administration of professional training sessions within an organization.

## 📋 Overview

This Training Management System is a PFE (Projet de Fin d'Études) project that provides a complete solution for:
- Managing training sessions and schedules
- Administering trainers and participants
- Organizing central and regional structures
- Tracking user registrations and inscriptions
- Sending notifications and emails
- Real-time updates via WebSocket

## 🏗️ Architecture

The application follows a modern full-stack architecture:

### Frontend (Angular)
- **Framework**: Angular 16.2.0
- **UI Libraries**: Angular Material, Bootstrap 5, Syncfusion, DayPilot, FullCalendar
- **Real-time**: WebSocket support with STOMP and Socket.IO
- **Build Tool**: Angular CLI

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.2.3
- **Java Version**: 17
- **Database**: PostgreSQL
- **API Documentation**: Swagger/OpenAPI
- **Email**: Gmail SMTP integration
- **Security**: Spring Security with password encryption

## 🗄️ Database Schema

The system uses PostgreSQL with the following main entities:

### Core Entities
- **Formation**: Training sessions with title, dates, duration, budget, and domain
- **Formateur**: Trainers with personal details and employer association
- **Participant**: Training participants linked to regional/central structures and profiles
- **Employeur**: Employers/organizations
- **Domaine**: Training domains/categories
- **Profil**: User profiles/roles
- **Utilisateur**: System users with authentication credentials
- **Inscription**: Registration records linking participants to formations

### Organizational Structure
- **StructCentrale**: Central organizational structures
- **StructRegionale**: Regional structures (24 Tunisian governorates)

### Communication
- **Notificationn**: Notification system with timestamps and read status

## 🚀 Features

### User Management
- User registration and authentication
- Role-based access control
- Password reset functionality
- Profile management

### Training Management
- Create and manage training sessions
- Assign trainers to formations
- Set training schedules and budgets
- Categorize by domain

### Registration System
- Participant enrollment in training sessions
- Track registration status
- Manage participant profiles

### Organizational Management
- Central and regional structure administration
- Employer management
- Profile and role assignment

### Communication
- Email notifications via Gmail SMTP
- Real-time notifications via WebSocket
- Message tracking and read status

### Real-time Features
- WebSocket integration for live updates
- STOMP protocol support
- Socket.IO client integration

## 📦 Technology Stack

### Frontend Dependencies
```json
{
  "@angular/animations": "^17.3.8",
  "@angular/material": "^17.2.14",
  "@angular/cdk": "^16.2.14",
  "bootstrap": "^5.3.3",
  "@fullcalendar/core": "^6.1.11",
  "@daypilot/daypilot-lite-angular": "^3.21.0",
  "@syncfusion/ej2-angular-calendars": "^25.1.40",
  "angular-calendar": "^0.31.1",
  "chart.js": "^4.4.2",
  "@stomp/stompjs": "^7.0.0",
  "ngx-socket-io": "^4.6.1"
}
```

### Backend Dependencies
```xml
<dependencies>
  <spring-boot-starter-web/>
  <spring-boot-starter-data-jpa/>
  <spring-boot-starter-mail/>
  <spring-boot-starter-websocket/>
  <spring-security-crypto/>
  <postgresql/>
  <springdoc-openapi-starter-webmvc-ui/>
</dependencies>
```

## 🛠️ Installation

### Prerequisites
- Java 17 or higher
- Node.js 18+ and npm
- PostgreSQL database
- Maven (for backend)
- Angular CLI (for frontend)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd springboot-project-isi/springboot-projet-isi
```

2. Configure database connection in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/postgres
spring.datasource.username=postgres
spring.datasource.password=your_password
```

3. Configure email settings in `src/main/resources/application.yml`:
```yaml
spring:
  mail:
    host: smtp.gmail.com
    username: your_email@gmail.com
    password: your_app_password
    port: 587
```

4. Build and run the application:
```bash
./mvnw clean install
./mvnw spring-boot:run
```

The backend will start on port 8084.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd angular-project-isi/angular-projet-isi-asma
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
ng serve
```

The frontend will be available at `http://localhost:4200/`

## 📚 API Documentation

Once the backend is running, access the Swagger UI documentation at:
```
http://localhost:8084/api-docs.html
```

## 🔧 Configuration

### Database Configuration
- Default database: PostgreSQL
- Port: 5432
- Hibernate DDL auto: update (creates/updates tables automatically)

### Server Configuration
- Backend port: 8084
- Frontend port: 4200

### Email Configuration
- SMTP server: smtp.gmail.com
- Port: 587
- TLS enabled

## 📁 Project Structure

```
web_app_isi-main/
├── angular-project-isi/
│   └── angular-projet-isi-asma/
│       ├── src/
│       │   ├── app/
│       │   │   ├── private/
│       │   │   │   ├── components/
│       │   │   │   │   ├── dashboard/
│       │   │   │   │   ├── login/
│       │   │   │   │   ├── formation/
│       │   │   │   │   ├── formateur/
│       │   │   │   │   ├── participant/
│       │   │   │   │   ├── employeur/
│       │   │   │   │   ├── structure/
│       │   │   │   │   └── ...
│       │   │   │   ├── services/
│       │   │   │   └── model/
│       │   │   └── layouts/
│       └── package.json
└── springboot-project-isi/
    └── springboot-projet-isi/
        ├── src/
        │   ├── main/
        │   │   ├── java/
        │   │   │   └── com/example/pfe/
        │   │   │       ├── Controller/
        │   │   │       ├── Service/
        │   │   │       ├── ServiceImpl/
        │   │   │       ├── Repository/
        │   │   │       ├── Entities/
        │   │   │       ├── Dto/
        │   │   │       └── Config/
        │   │   └── resources/
        └── pom.xml
```

## 🔐 Security

- Password encryption using Spring Security Crypto
- JWT-based authentication (configured in ApplicationConfig)
- Role-based access control
- CORS configuration for frontend-backend communication

## 🌐 Regional Support

The system supports all 24 Tunisian governorates:
Ariana, Béja, Ben Arous, Bizerte, Gabès, Gafsa, Jendouba, Kairouan, Kasserine, Kébili, Le Kef, Mahdia, Manouba, Médenine, Monastir, Nabeul, Sfax, Sidi Bouzid, Siliana, Sousse, Tataouine, Tozeur, Tunis, Zaghouan

## 📧 Email Features

- Password reset emails
- Training notifications
- Registration confirmations
- System notifications

## 🔌 WebSocket Features

- Real-time notifications
- Live training updates
- Participant status changes
- Formation schedule updates

## 🧪 Testing

### Backend Tests
```bash
cd springboot-project-isi/springboot-projet-isi
./mvnw test
```

### Frontend Tests
```bash
cd angular-project-isi/angular-projet-isi-asma
ng test
```

## 📝 License

This is a PFE (Projet de Fin d'Études) project.

## 👥 Authors

- Project developed as part of an academic final year project

## 🤝 Contributing

This is an academic project. For contributions or questions, please contact the development team.

## 📞 Support

For issues or questions, please refer to the project documentation or contact the development team."  
