export const environment = {
  production: false,
  dataSource: 'mock', // 'mock' | 'firebase'
  firebase: {
    // TODO: Add your Firebase configuration here when ready to switch
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
  },
  apiUrl: 'http://localhost:4200/api',
  enableAnalytics: false,
};
