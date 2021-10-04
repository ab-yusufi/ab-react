// add firebase configuration and export it
export const firebaseConfig = {
  // ADD YOUR FIREBASE INFO HERE
  apiKey: process.env.REACT_APP_CONTACT_KEY,
  authDomain: process.env.REACT_APP_CONTACT_DOMAIN,
  projectId: process.env.REACT_APP_CONTACT_ID,
  storageBucket: process.env.REACT_APP_CONTACT_BUCKET,
  messagingSenderId: process.env.REACT_APP_CONTACT_MESSAGING,
  appId: process.env.REACT_APP_CONTACT_APP,
};
//image configuration
export const imageConfig = {
  quality: 0.2,
  maxWidth: 800,
  maxHeight: 600,
  autoRotate: true,
};
