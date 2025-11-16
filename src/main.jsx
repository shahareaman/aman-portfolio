import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import 'aos/dist/aos.css';
import './index.css';

// AOS init
import AOS from 'aos';
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true,
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
