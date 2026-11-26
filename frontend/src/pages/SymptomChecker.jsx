import React, { useState } from 'react';
import { Stethoscope, Sparkles } from 'lucide-react';

export default function SymptomChecker({ token }) {
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyzeSymptoms = async () => {
    if (!symptoms.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/analyze-symptoms', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ symptoms })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="glass-card">
      <h2><Stethoscope style={{verticalAlign: 'middle', marginRight: '8px'}}/> AI Symptom Analyzer</h2>
      <p style={{marginBottom: '1.5rem', color: 'var(--text-secondary)'}}>
        Describe how you are feeling, and our AI will provide relatable solutions and home remedies.
      </p>
      
      <textarea 
        rows="5" 
        placeholder="E.g., I have a headache, my throat hurts, and I feel very tired..."
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
      />
      
      <button className="btn" onClick={analyzeSymptoms} disabled={loading || !symptoms.trim()}>
        {loading ? 'Analyzing...' : 'Analyze Symptoms'} <Sparkles size={16} />
      </button>

      {result && (
        <div className="symptom-results glass-card" style={{marginTop: '2rem'}}>
          {result.error ? (
            <div className="result-section" style={{color: '#f43f5e'}}>
              <h3>Error Analysis</h3>
              <p>{result.error}</p>
            </div>
          ) : (
            <>
              <div className="result-section">
                <h3>Possible Condition</h3>
                <p>{result.condition_guess}</p>
              </div>
          
          {result.reasoning && (
            <div className="result-section">
              <h3>Why is this happening?</h3>
              <p>{result.reasoning}</p>
            </div>
          )}

          {result.medicines && result.medicines.length > 0 && (
            <div className="result-section">
              <h3>Suggested Over-the-counter Medicines</h3>
              <ul>
                {result.medicines.map((med, i) => <li key={i}>{med}</li>)}
              </ul>
            </div>
          )}
          
          <div className="result-section">
            <h3>Recommended Solutions</h3>
            <ul>
              {result.solutions?.map((sol, i) => <li key={i}>{sol}</li>)}
            </ul>
          </div>
          
          <div className="result-section">
            <h3>Home Remedies</h3>
            <ul>
              {result.home_remedies?.map((rem, i) => <li key={i}>{rem}</li>)}
            </ul>
          </div>

          <div className="disclaimer">
            {result.disclaimer}
          </div>
          </>
          )}
        </div>
      )}
    </div>
  );
}
