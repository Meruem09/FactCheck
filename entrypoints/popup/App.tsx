import { useState, useEffect } from 'react';
import { storage } from '#imports'; // WXT's storage API for persistence
import wxtLogo from '/wxt.svg'; // Placeholder; replace with your extension icon, e.g., '@/assets/ext-icon.svg'
import './App.css';

// Define a storage item for the enabled state (persists in browser.storage.local)
const enabledItem = storage.defineItem<boolean>('local:enabled', {
  defaultValue: true,
});

function App() {
  const [enabled, setEnabled] = useState<boolean>(false); // Initial placeholder until loaded

  // Load the enabled state from storage on mount
  useEffect(() => {
    enabledItem.getValue().then((value) => setEnabled(value));
  }, []);

  // Toggle and persist the state
  const toggleEnabled = async () => {
    const newValue = !enabled;
    await enabledItem.setValue(newValue);
    setEnabled(newValue);
  };

  return (
    <div className="app">
      <img src={wxtLogo} className="icon" alt="News Verifier Icon" />
      <h1>News Verifier</h1>
      <div className="section description">
        <p>
          Effortlessly verify the authenticity of news articles and claims by cross-referencing with trusted sources like fact-checking sites and reputable news outlets.
        </p>
      </div>
      <div className="section usage">
        <h2>How to Use</h2>
        <ul>
          <li>Select any text on a webpage that you want to verify.</li>
          <li>Right-click the selection and choose "Verify with News Verifier" from the context menu, or click the verify icon if it appears.</li>
          <li>The extension will analyze and display results from reliable sources.</li>
        </ul>
      </div>
      <button className="toggle-btn" onClick={toggleEnabled}>
        {enabled ? 'Disable' : 'Enable'} Verification
      </button>
    </div>
  );
}

export default App;