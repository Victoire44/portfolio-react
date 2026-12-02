import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import * as serviceWorker from './serviceWorker';

// Attendre les polices Google avant le premier rendu : sinon le texte de
// l'accueil s'affiche d'abord dans la police système puis change d'un coup.
// Au-delà de 1,5 s on affiche quand même, pour ne jamais bloquer la page.
function fontsReady() {
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  const fonts = Promise.all([
    document.fonts.load("1em 'Poiret One'"),
    document.fonts.load("1em 'Lato'"),
  ]);
  const timeout = new Promise(resolve => setTimeout(resolve, 1500));
  return Promise.race([fonts, timeout]).catch(() => {});
}

fontsReady().then(() => {
  ReactDOM.render(<App />, document.getElementById('root'));
});

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
