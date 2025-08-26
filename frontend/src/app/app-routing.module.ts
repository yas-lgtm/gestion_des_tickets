import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TicketListComponent } from './components/ticket-list/ticket-list.component';
import { TicketDetailComponent } from './components/ticket-detail/ticket-detail.component';
import { StatsComponent } from './components/stats/stats.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login/login.component';
import { TicketHistoryListComponent } from './components/ticket-history-list/ticket-history-list.component';
import { TicketHistoryDetailComponent } from './components/ticket-history-detail/ticket-history-detail.component';
import { TicketTypeListComponent } from './components/ticket-type-list/ticket-type-list.component';
import { TicketTypeFormComponent } from './components/ticket-type-form/ticket-type-form.component';
import { TicketStateListComponent } from './components/ticket-state-list/ticket-state-list.component';
import { TicketStateFormComponent } from './components/ticket-state-form/ticket-state-form.component';
import { TicketPriorityListComponent } from './components/ticket-priority-list/ticket-priority-list.component';
import { TicketPriorityFormComponent } from './components/ticket-priority-form/ticket-priority-form.component';
import { ArticleDetailComponent } from './components/article-detail/article-detail.component';
import { ArticleListComponent } from './components/article-list/article-list.component';

import { ServiceListComponent } from './components/service-list/service-list.component';

import { UserListComponent } from './components/user-list/user-list.component';

const routes: Routes = [
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'users', component: UserListComponent },
  { path: 'service', component: ServiceListComponent },
    { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
    { path: 'tickets', component: TicketListComponent, canActivate: [AuthGuard] },
    { path: 'tickets/:id', component: TicketDetailComponent, canActivate: [AuthGuard] },
    { path: 'articles/:id', component: ArticleDetailComponent, canActivate: [AuthGuard] },
    { path: 'stats', component: StatsComponent, canActivate: [AuthGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'ticket_history', component: TicketHistoryListComponent, canActivate: [AuthGuard] },
    { path: 'ticket-history/:id', component: TicketHistoryDetailComponent, canActivate: [AuthGuard] },
    { path: 'ticket_type', component: TicketTypeListComponent },
    { path: 'ticket_type/new', component: TicketTypeFormComponent },
    { path: 'ticket_type/:id/edit', component: TicketTypeFormComponent },
    { path: 'ticket_state', component: TicketStateListComponent },
    { path: 'ticket_state/new', component: TicketStateFormComponent },
    { path: 'ticket_state/:id/edit', component: TicketStateFormComponent },
    { path: 'ticket_priority', component: TicketPriorityListComponent },
    { path: 'ticket_priority/new', component: TicketPriorityFormComponent },
    { path: 'ticket_priority/:id/edit', component: TicketPriorityFormComponent },
    { path: 'article-list', component: ArticleListComponent },
    // ...ajoute d'autres routes pour les autres entités si besoin...
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
