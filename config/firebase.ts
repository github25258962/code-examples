import { initializeApp } from '@firebase/app';
import { firebase } from '@react-native-firebase/firestore';
import { getAuth, indexedDBLocalPersistence } from '@firebase/auth';


const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

const app = initializeApp(firebaseConfig);
const db = firebase.firestore();
const authentication = getAuth(app);


export { authentication, db, firebase };
