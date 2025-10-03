import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideFirebaseApp(() => initializeApp({"projectId":"kswedding-3e99f","appId":"1:989750437657:web:37e81ad1b2c48c0827c788","storageBucket":"kswedding-3e99f.firebasestorage.app","apiKey":"AIzaSyCuBFcYIb41DpV-HuGHWXMfmHvQaM0IbMU","authDomain":"kswedding-3e99f.firebaseapp.com","messagingSenderId":"989750437657","measurementId":"G-W0RLLHL455"})), provideFirestore(() => getFirestore())]
};
