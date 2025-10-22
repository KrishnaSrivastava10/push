import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: { translation: { welcome: 'Welcome', bookGas: 'Book Gas', hazardMonitor: 'Hazard Monitor', history: 'History', contacts: 'Emergency Contacts', logout: 'Logout', login: 'Login', register: 'Register' } },
  hi: { translation: { welcome: 'स्वागत है', bookGas: 'गैस बुक करें', hazardMonitor: 'खतरा मॉनिटर', history: 'इतिहास', contacts: 'आपातकालीन संपर्क', logout: 'लॉगआउट', login: 'लॉगिन', register: 'रजिस्टर' } }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
