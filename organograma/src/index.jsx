// import "core-js/stable";
// import "regenerator-runtime/runtime";
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.css'
// import BaseOrganograma from './organograma/app.js'
import App from './App.jsx';
// import reportWebVitals from './reportWebVitals';


const rootOrganograma = ReactDOM.createRoot(document.getElementById('rootOrganograma'));
rootOrganograma.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
