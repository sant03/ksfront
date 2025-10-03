import { Component } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GuestsService } from '../../services/guests.service';

export interface Invitado {
  id: string;
  nombre: string;
  cuposAsignados: number;
  cuposConfirmados: number;
}

@Component({
  selector: 'app-guests',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './guests.component.html',
  styleUrl: './guests.component.css'
})
export class GuestsComponent {

  constructor(private guestService: GuestsService) {}

  ngOnInit(): void {
    this.getAll();
  }

  guests: Invitado[] = [];

  showForm = false;
  editingGuest: Invitado | null = null;

  form: Invitado = {
    id: '',
    nombre: '',
    cuposAsignados: 1,
    cuposConfirmados: 0
  };

  openForm() {
    this.form = { id: '',
      nombre: '',
      cuposAsignados: 1,
      cuposConfirmados: 0 
    };
    this.showForm = true;
  }

  editGuest(guest: Invitado) {
    this.showForm = true;
    this.editingGuest = guest;
    this.guestService.getGuestById(guest.id).subscribe(guest => {
      this.form = { ...guest };
    });
  }

  deleteGuest(guest: Invitado) {
    const confirmDelete = confirm(`¿Seguro que deseas eliminar a ${guest.nombre}?`);
    if (!confirmDelete) return;

    this.guestService.deleteGuest(guest.id).subscribe({
      next: () => {
        this.guests = this.guests.filter(g => g.id !== guest.id);
        console.log('Invitado eliminado');
      },
      error: (err) => {
        console.error('Error al eliminar el invitado:', err);
        alert('No se pudo eliminar el invitado.');
      }
    });

  }

  shareLink(guest: Invitado) {
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/invitacion/${guest.id}`; // 👈 sin .toLowerCase()
  
    navigator.clipboard.writeText(link).then(() => {
      alert(`Link copiado al portapapeles: ${link}`);
    }).catch(() => {
      alert(`No se pudo copiar el link. Aquí está: ${link}`);
    });
  }


  closeForm() {
    this.showForm = false;
    this.editingGuest = null;
  }

  getAll() {
    this.guestService.getGuests().subscribe(data => {
      this.guests = data;
      console.log(this.guests); // Verifica que los campos estén bien
    });

  }

  generateGuestCode(nombre: string): string {
    const cleanName = nombre.trim().toLowerCase().replace(/\s+/g, '-');
    const digits = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${digits}-${cleanName}`;
  }



  createguest() {
    if(this.form.nombre != ''){
      if(this.form.id != null && this.form.id != ''){
        this.closeForm();
        this.guestService.updateGuest(this.form).subscribe({
          next: () => {
            const index = this.guests.findIndex(g => g.id === this.form.id);
            if (index !== -1) {
              this.guests[index] = this.form;
            }
            console.log('Invitado actualizado');
          },
          error: (err) => {
            console.error('Error al actualizar el invitado:', err);
            alert('No se pudo actualizar el invitado.');
          }
        });
        
      }else{
        
        this.guestService.createGuest(this.form).then((data) => {
          console.log(data);
        });
        this.closeForm();
      }
    }else{
      alert('Coloca el nombre')
    }

  }

  


}
