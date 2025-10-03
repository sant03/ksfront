import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { GuestsComponent } from './components/guests/guests.component';
import { InvitationComponent } from './components/invitation/invitation.component';

export const routes: Routes = [
 { path: '', redirectTo: '/guests', pathMatch: 'full' },
 { path: 'home', component: InvitationComponent },
 { path: 'guests', component: GuestsComponent },
 { path: 'invitacion/:id', component: InvitationComponent}
];
