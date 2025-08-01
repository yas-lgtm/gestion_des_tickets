# Système de Gestion Globale des Tickets d’Entreprise

## Présentation
Application interne pour la visualisation, le filtrage et l’analyse des tickets d’entreprise.  
Technologies : Spring Boot (Java, REST API), Angular 15+, MySQL.

## Fonctionnalités principales
- Consultation et filtrage des tickets (état, priorité, file, agent, dates…)
- Détail complet d’un ticket
- Analyse des temps de traitement (hors weekends/jours fériés)
- Affichage du premier message (article initial)
- Statistiques et export
- Gestion des files, priorités, types, services, SLA, utilisateurs internes (admin)

## Architecture
- **Backend** : Spring Boot, Spring Data JPA, DTOs, sécurité JWT, logging admin
- **Frontend** : Angular, services REST, composants modulaires
- **Base de données** : Structure OTRS existante (lecture seule sur ticket, article, history)

## Sécurité
- Authentification JWT ou session
- Rôles : AGENT, ADMIN
- Pas d’accès public

## Démarrage
1. Configurer la base MySQL existante
2. Lancer le backend : `mvn spring-boot:run`
3. Lancer le frontend : `ng serve`
4. Accéder à l’interface Angular

## Livrables
- Code source complet (backend + frontend)
- Fichier SQL mock
- Documentation technique
- Diagrammes UML
- Rapport d’analyse

## Planning estimatif
- Étude et modélisation : 2 jours
- Backend : 3 jours
- Frontend : 4 jours
- Tests et ajustements : 1 jour
- Livraison : 1 jour

# Système de Gestion Globale des Tickets d’Entreprise

## Backend Spring Boot

- Entités JPA mappées sur la base OTRS
- DTOs pour chaque entité
- Repositories Spring Data JPA (lecture seule)
- Services pour chaque entité (filtrage, mapping DTO, calculs)
- Contrôleurs REST pour chaque entité
- Sécurité Spring Security (httpBasic, rôles AGENT/ADMIN)
- Calcul des jours ouvrés pour le temps de traitement des tickets (weekends et jours fériés)
- Statistiques globales, par agent, par file
- Gestion des SLA, files, priorités, types, utilisateurs, customer users

## Démarrage

1. Configurer la base MySQL existante
2. Lancer le backend : `mvn spring-boot:run`
3. Accéder aux endpoints REST `/api/*`

## Endpoints principaux

- `/api/tickets` : Liste paginée et filtrée des tickets
- `/api/articles` : Articles liés à un ticket
- `/api/ticket-history` : Historique d’un ticket
- `/api/queues` : Files d’attente
- `/api/priorities` : Priorités
- `/api/states` : États
- `/api/types` : Types
- `/api/services` : Services
- `/api/users` : Utilisateurs internes
- `/api/customer-users` : Utilisateurs clients
- `/api/slas` : SLA
- `/api/stats` : Statistiques

## Sécurité

- Authentification httpBasic (JWT possible)
- Rôles : AGENT, ADMIN

## Fonctionnalités

- Lecture seule sur les tables ticket, article, history
- Filtrage avancé, pagination
- Calcul des temps de traitement hors weekends/jours fériés
- Statistiques et export

## À compléter côté frontend

- Appel des endpoints REST via Angular
- Composants : TicketList, TicketDetail, FilterBar, Stats

## Livrables

- Code source complet backend + frontend
- Fichier SQL mock
- Documentation technique
- Diagrammes UML
- Rapport d’analyse
