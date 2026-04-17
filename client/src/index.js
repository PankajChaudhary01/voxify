import React from 'react';
import ReactDOM from 'react-dom/client';
import PublicRoutes from './Routes/PublicRoutes';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import './assets/Stylesheet/style.css'

import AOS from 'aos';
import 'aos/dist/aos.css';

// Initialize AOS
AOS.init({
  duration: 800, 
  offset: 120,   
  loop: true,    
  delay: 50,     
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <PublicRoutes/>
  </React.StrictMode>
);