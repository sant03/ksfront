import { Injectable } from '@angular/core';
import {
  addDoc,
  collection,
  collectionData,
  deleteDoc,
  doc,
  docData,
  Firestore,
  updateDoc,
} from '@angular/fire/firestore';
import { from, Observable } from 'rxjs';

export interface Invitado {
  id: string;
  nombre: string;
  cuposAsignados: number;
  cuposConfirmados: number;
}


@Injectable({
  providedIn: 'root',
})
export class GuestsService {
  private collectionName = 'invitados';
  constructor(private firestore: Firestore) {}

  createGuest(guest: Omit<Invitado, 'id'>): Promise<void> {
    const guestCollection = collection(this.firestore, 'invitados');
    return addDoc(guestCollection, guest).then(docRef => {
      return updateDoc(docRef, { id: docRef.id }); // 👈 guarda el id dentro del documento
    });
  }


   getGuestById(id: string): Observable<Invitado> {
    const guestDocRef = doc(this.firestore, `invitados/${id}`);
    return docData(guestDocRef, { idField: 'id' }) as Observable<Invitado>;
  }

  deleteGuest(id: string): Observable<void> {
    const guestDocRef = doc(this.firestore, `invitados/${id}`);
    return from(deleteDoc(guestDocRef));
  }


  getGuests(): Observable<any> {
    const guestCollection = collection(this.firestore, this.collectionName);
    return collectionData(guestCollection, { idField: 'id' }) as Observable<Invitado[]>;
  }

  updateGuest(guest: Invitado): Observable<void> {
    const guestDocRef = doc(this.firestore, `invitados/${guest.id}`);
    const { id, ...data } = guest; // excluye el id del cuerpo
    return from(updateDoc(guestDocRef, data));
  }

}
