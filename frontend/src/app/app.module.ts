import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatExpansionModule } from '@angular/material/expansion';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { TicketListComponent } from './components/ticket-list/ticket-list.component';
import { TicketDetailComponent } from './components/ticket-detail/ticket-detail.component';
import { FilterBarComponent } from './components/filter-bar/filter-bar.component';
import { StatsComponent } from './components/stats/stats.component';
import { AppRoutingModule } from './app-routing.module';
import { LoginComponent } from './components/login/login.component';
import { SideMenuComponent } from './components/side-menu/side-menu.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { TicketHistoryFormComponent } from './components/ticket-history-form/ticket-history-form.component';
import { TicketHistoryListComponent } from './components/ticket-history-list/ticket-history-list.component';
import { TicketTypeListComponent } from './components/ticket-type-list/ticket-type-list.component';
import { TicketTypeFormComponent } from './components/ticket-type-form/ticket-type-form.component';
import { TicketStateListComponent } from './components/ticket-state-list/ticket-state-list.component';
import { TicketStateFormComponent } from './components/ticket-state-form/ticket-state-form.component';
import { TicketPriorityListComponent } from './components/ticket-priority-list/ticket-priority-list.component';
import { TicketPriorityFormComponent } from './components/ticket-priority-form/ticket-priority-form.component';
import { ArticleListComponent } from './components/article-list/article-list.component';
import { ServiceListComponent } from './components/service-list/service-list.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { TruncatePipe } from './components/article-list/article-list.component';
import { ArticleDetailComponent } from './components/article-detail/article-detail.component';

@NgModule({
    declarations: [
        AppComponent,
        UserListComponent,
        ServiceListComponent,
        TicketListComponent,
        TicketDetailComponent,
        FilterBarComponent,
        StatsComponent,
        LoginComponent,
        SideMenuComponent,
        DashboardComponent,
        TicketHistoryFormComponent,
        TicketHistoryListComponent,
        TicketTypeListComponent,
        TicketTypeFormComponent,
        TicketStateListComponent,
        TicketStateFormComponent,
        TicketPriorityListComponent,
        TicketPriorityFormComponent,
        // Ajout des composants Article
        ArticleListComponent,
        ArticleDetailComponent,
        TruncatePipe,
        ArticleDetailComponent
    ],
  imports: [
    BrowserModule,
    FormsModule,
    MatIconModule,
    MatTooltipModule,
    BrowserAnimationsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatSnackBarModule,
    MatSidenavModule,
    MatListModule,
    MatTooltipModule,
    MatExpansionModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatSnackBarModule,
    MatSidenavModule,
    MatListModule,
    MatTooltipModule,
    MatExpansionModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
    providers: [
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }