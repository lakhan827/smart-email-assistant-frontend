import { useState } from 'react';
import './App.css';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('Professional');
  const [generatedReply, setGeneratedReply] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const generateReply = async () => {
    if (!emailContent.trim()) {
  setError('Please enter an email first.');
  return;
}

setError('');

    setLoading(true);
    setGeneratedReply('');

    try {
      const response = await fetch('http://localhost:8080/api/email/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ emailContent, tone }),
      });

      const data = await response.text();

      if (!response.ok) {
        throw new Error(data);
      }

      setGeneratedReply(data);
    }  catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    }
      finally {
      setLoading(false);
    }
  };

  return (
      <div className="app">
        <h1>Smart Email Assistant</h1>
        <p>Generate professional email replies with AI</p>

        <label>Email Content</label>
        <textarea
            placeholder="Paste the email you received..."
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
        />

        <label>Select Tone</label>
        <select value={tone} onChange={(e) => setTone(e.target.value)}>
          <option>Professional</option>
          <option>Friendly</option>
          <option>Formal</option>
          <option>Casual</option>
        </select>
        {error && <p className="error">{error}</p>}
        <button onClick={generateReply} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Reply'}
        </button>

        {generatedReply && (
            <div className="result">
              <h2>Generated Email</h2>
              <pre>{generatedReply}</pre>
              <button
              onClick={() => navigator.clipboard.writeText(generatedReply)}
              className="copy-button"
            >
              Copy Email
            </button>
            </div>
        )}
      </div>
  );
}

export default App;