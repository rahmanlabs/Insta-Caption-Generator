import { useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000';

function App() {
  const [topic, setTopic] = useState('');
  const [captions, setCaptions] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (event) => {
    event.preventDefault();
    setError('');
    setCaptions('');

    const cleanTopic = topic.trim();
    if (!cleanTopic) {
      setError('Please enter a caption topic.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/generate-caption`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic: cleanTopic }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.details || data?.error || 'Unable to generate captions.');
      }

      setCaptions(data.caption || 'No captions were returned.');
    } catch (fetchError) {
      setError(fetchError.message || 'Unable to generate captions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="hero-card">
        <section className="hero-copy">
          <span className="eyebrow">Instagram caption studio</span>
          <h1>Generate magnetic caption copy instantly.</h1>
          <p>
            Launch your next post with smart Instagram captions designed for creators,
            brands, and fast-moving feeds.
          </p>

          <div className="feature-grid">
            <article>
              <h3>Dark modern theme</h3>
              <p>Premium SaaS styling built for creators and marketing teams.</p>
            </article>
            <article>
              <h3>Instagram vibes</h3>
              <p>Gradient accents, bold typography, and mobile-first layout.</p>
            </article>
            <article>
              <h3>Fast results</h3>
              <p>Submit a topic and get instant caption ideas with a clean workflow.</p>
            </article>
          </div>
        </section>

        <aside className="interactive-panel">
          <div className="panel-header">
            <div>
              <span className="panel-title">Caption generator</span>
              <p>Type a topic and press generate to see AI caption ideas.</p>
            </div>
            <div className="badge">AI</div>
          </div>

          <form className="prompt-form" onSubmit={handleGenerate}>
            <label htmlFor="topic">Topic</label>
            <input
              id="topic"
              type="text"
              placeholder="e.g. beach day, new launch, cozy coffee"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              disabled={loading}
            />

            <button type="submit" disabled={loading}>
              {loading ? (
                <span className="button-loading">Generating…</span>
              ) : (
                'Generate caption'
              )}
            </button>
          </form>

          {error && <div className="toast error">{error}</div>}

          <div className="output-card">
            <div className="output-header">
              <div>
                <span>Output</span>
                <p>Generated captions appear here.</p>
              </div>
            </div>
            <div className="output-body">
              {loading ? (
                <div className="loading-block">
                  <div className="spinner" />
                  <span>Thinking in progress…</span>
                </div>
              ) : captions ? (
                <pre>{captions}</pre>
              ) : (
                <p className="empty-state">Enter a topic to generate your first caption.</p>
              )}
            </div>
          </div>
        </aside>
      </div>

      <footer className="footer-note">
        <span>Built for creators • AI-powered captions • Responsive SaaS experience</span>
      </footer>
    </div>
  );
}

export default App;
