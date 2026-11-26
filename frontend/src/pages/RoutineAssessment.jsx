import React, { useState, useEffect } from 'react';
import { Activity, Sparkles } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

export default function RoutineAssessment({ token }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/questions', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setQuestions(data))
      .catch(err => console.error(err));
  }, [token]);

  const handleOptionSelect = (qId, option) => {
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const submitRoutine = async () => {
    if (Object.keys(answers).length < questions.length) {
      alert("Please answer all questions");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/analyze-routine', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ answers })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (result) {
    if (result.error) {
      return (
        <div className="glass-card">
          <h2>Error Occurred</h2>
          <p style={{color: '#f43f5e'}}>{result.error}</p>
          <button className="btn" onClick={() => setResult(null)} style={{marginTop: '1rem'}}>Try Again</button>
        </div>
      );
    }

    const chartData = [
      { subject: 'Sleep', A: result.category_scores.Sleep, fullMark: 100 },
      { subject: 'Activity', A: result.category_scores.Activity, fullMark: 100 },
      { subject: 'Diet', A: result.category_scores.Diet, fullMark: 100 },
      { subject: 'Stress Management', A: result.category_scores.Stress, fullMark: 100 }
    ];

    return (
      <div className="glass-card">
        <div className="score-display">
          <div className="score-circle">{result.overall_score}</div>
          <h2>Your Health Score</h2>
        </div>
        
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
              <PolarGrid stroke="rgba(255,255,255,0.2)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-primary)' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Score" dataKey="A" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.5} />
              <RechartsTooltip contentStyle={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}/>
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="result-section">
          <h3>Recommendations for Improvement</h3>
          <ul>
            {result.recommendations?.map((rec, i) => <li key={i}>{rec}</li>)}
          </ul>
        </div>
        
        <button className="btn" onClick={() => {setResult(null); setAnswers({});}}>Retake Assessment</button>
      </div>
    );
  }

  return (
    <div className="glass-card">
      <h2><Activity style={{verticalAlign: 'middle', marginRight: '8px'}}/> Daily Routine Assessment</h2>
      <p style={{marginBottom: '2rem', color: 'var(--text-secondary)'}}>
        Answer these questions about your daily habits to get an AI-powered health analysis.
      </p>

      {questions.map((q) => (
        <div key={q.id} className="question-block">
          <p>{q.id}. {q.text}</p>
          <div className="options-grid">
            {q.options.map((opt, i) => (
              <div 
                key={i} 
                className={`option-btn ${answers[q.id] === opt ? 'selected' : ''}`}
                onClick={() => handleOptionSelect(q.id, opt)}
              >
                {opt}
              </div>
            ))}
          </div>
        </div>
      ))}

      <button className="btn" onClick={submitRoutine} disabled={loading || questions.length === 0}>
        {loading ? 'Analyzing...' : 'Get Routine Analysis'} <Sparkles size={16} />
      </button>
    </div>
  );
}
