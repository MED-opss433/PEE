import React, { useState } from 'react';
import SectionHeader from './UI/SectionHeader.jsx';
import Card from './UI/Card.jsx';
import { verses, prayers } from '../data/verses.js';

export default function Faith() {
  const [idx, setIdx] = useState(0);

  const nextVerse = () => setIdx((i) => (i + 1) % verses.length);

  return (
    <div>
      <SectionHeader title="Faith" subtitle="Verses and prayers for healing and strength" />
      <div className="grid">
        <Card title="Verse">
          <p style={{ marginBottom: '0.5rem' }}>"{verses[idx].text}"</p>
          <p><strong>{verses[idx].ref}</strong></p>
          <button onClick={nextVerse}>Next verse</button>
        </Card>
        <Card title="Prayers">
          <ul className="list">
            {prayers.map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong>
                <div><small>{p.text}</small></div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
