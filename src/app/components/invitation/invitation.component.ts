import { Component } from '@angular/core';
import { GuestsService, Invitado } from '../../services/guests.service';
import { RouterModule, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-invitation',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './invitation.component.html',
  styleUrl: './invitation.component.css'
})
export class InvitationComponent {

  constructor(private guestService: GuestsService, private route: ActivatedRoute) {}
  
    ngOnInit(): void {
      this.getGuestById()
    }
  
    guest: Invitado = {
      id : '',
      nombre: '',
      cuposAsignados: 0,
      cuposConfirmados: 0,
    } 
  
    getGuestById() {
        this.route.paramMap.subscribe(params => {
        const id = params.get('id');
        if (id) {
          this.guestService.getGuestById(id).subscribe(guest => {
            this.guest = guest;
            console.log(guest)
          });
        }
      });
    }
    
   

}
