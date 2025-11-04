import React, { useState } from 'react';
import ReactModal from 'react-modal';
import './App.css';

ReactModal.setAppElement('#root');

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [nom, setNom] = useState('');

  return (
    <div className="app">
      <h1 className="title">Modal simple</h1>

      <div className="controls">
        <input
          className="input"
          type="text"
          placeholder="Ton nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />

        <button className="btn btn-primary" onClick={() => setIsOpen(true)}>
          Ouvrir
        </button>
      </div>

      <ReactModal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        className="modal"
        overlayClassName="overlay"
      >
        <p className="modal-text">Hello {nom || '...'} — continuer ?</p>
        <div className="modal-actions">
          <button className="btn btn-yes" onClick={() => setIsOpen(false)}>Oui</button>
          <button className="btn btn-no" onClick={() => setIsOpen(false)}>Non</button>
        </div>
      </ReactModal>
    </div>
  );
}

export default App;