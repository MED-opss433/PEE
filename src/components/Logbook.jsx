import React, { useEffect, useState } from 'react';
import SectionHeader from './UI/SectionHeader.jsx';
import Card from './UI/Card.jsx';

const KEY = 'medicia-logbook';

export default function Logbook() {
  const [entries, setEntries] = useState([]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10));
  const [time, setTime] = useState(() => new Date().toTimeString().slice(0,5));
  const [value, setValue] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
    setEntries(saved);
  }, []);

  const addEntry = () => {
    if (!value) return;
    const entry = { id: crypto.randomUUID(), date, time, value };
    const next = [entry, ...entries].slice(0, 200);
    setEntries(next);
    localStorage.setItem(KEY, JSON.stringify(next));
    setValue('');
  };

  const clearEntries = () => {
    if (confirm('Clear all log entries?')) {
      localStorage.removeItem(KEY);
      setEntries([]);
    }
  };

  return (
    <div>
      <SectionHeader title="Blood sugar logbook" subtitle="Record checks for your own tracking" />
      <Card title="Add entry">
        <div className="input-row">
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <label>Time</label>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          <label>Value</label>
          <input type="text" placeholder="e.g., 6.5" value={value} onChange={(e) => setValue(e.target.value)} />
          <button onClick={addEntry}>Save</button>
        </div>
        <small className="muted">This is for personal tracking only, not medical diagnosis.</small>
      </Card>

      <Card title="Recent entries">
        {entries.length === 0 ? (
          <p><small className="muted">No entries yet.</small></p>
        ) : (
          <table className="table">
            <thead>
              <tr><th>Date</th><th>Time</th><th>Value</th></tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id}><td>{e.date}</td><td>{e.time}</td><td>{e.value}</td></tr>
              ))}
            </tbody>
          </table>
        )}
        <div style={{ marginTop: '0.5rem' }}>
          <button className="secondary" onClick={clearEntries}>Clear all</button>
        </div>
      </Card>
    </div>
  );
}
