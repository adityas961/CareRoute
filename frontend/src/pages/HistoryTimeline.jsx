import React, { useState, useEffect } from 'react';
import { Clock, Stethoscope, Activity } from 'lucide-react';

export default function HistoryTimeline({ token }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/history', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setHistory(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [token]);

  if (loading) return <div className="glass-card"><p>Loading history...</p></div>;
  if (history.length === 0) return <div className="glass-card"><p>No history found. Try analyzing a symptom or your routine!</p></div>;

  return (
    <div className="glass-card">
      <h2><Clock style={{verticalAlign: 'middle', marginRight: '8px'}}/> Your Activity History</h2>
      <div className="timeline" style={{marginTop: '2rem'}}>
        {history.map((item, index) => {
          const date = new Date(item.createdAt).toLocaleString();
          return (
            <div key={index} style={{
              background: 'rgba(255,255,255,0.05)',
              padding: '1.5rem',
              borderRadius: '12px',
              marginBottom: '1rem',
              borderLeft: `4px solid ${item.type === 'symptom' ? '#ec4899' : '#38bdf8'}`
            }}>
              <p style={{fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem'}}>{date}</p>
              
              {item.type === 'symptom' ? (
                <>
                  <h3 style={{color: '#ec4899', marginBottom: '0.5rem'}}><Stethoscope size={16} style={{verticalAlign: 'text-bottom'}}/> Symptom Check</h3>
                  <p style={{fontStyle: 'italic', marginBottom: '1rem'}}>"{item.input_text}"</p>
                  <p><strong>Diagnosis Guess:</strong> {item.result_data.condition_guess}</p>
                </>
              ) : (
                <>
                  <h3 style={{color: '#38bdf8', marginBottom: '0.5rem'}}><Activity size={16} style={{verticalAlign: 'text-bottom'}}/> Routine Check</h3>
                  <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                    <div className="score-circle" style={{width: '60px', height: '60px', fontSize: '1.5rem', border: '3px solid #38bdf8'}}>
                      {item.result_data.overall_score}
                    </div>
                    <p><strong>Overall Score</strong></p>
                  </div>
                  <ul style={{marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)'}}>
                    {item.result_data.recommendations?.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
