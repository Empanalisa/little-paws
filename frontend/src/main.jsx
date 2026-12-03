import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// Main would only import the App component 
// anf the app component would contain everything together
createRoot(document.getElementById('root')).render( // finds the empty div with id root in index.html
  <StrictMode>
    {/* dev helper that warns you about common mistakes */}
    <BrowserRouter>
      {/* turns on routing for everything inside it, which is why we installed react-router-dom. Any component under it can use routes and links. */}
      <App />
      {/* the app component */}
    </BrowserRouter>
  </StrictMode>
);