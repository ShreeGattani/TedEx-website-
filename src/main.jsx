import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

try {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  console.error('Error rendering React app:', error);
  root.render(
    <div style={{ padding: '20px', color: 'red' }}>
      <h1>Error Loading App</h1>
      <p>{error.message}</p>
    </div>
  );
}