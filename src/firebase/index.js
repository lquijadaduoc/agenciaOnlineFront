import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import firebaseConfig from './config';

// Inicializa Firebase app y exporta `auth`
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
