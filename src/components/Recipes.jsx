import React from 'react';
import SectionHeader from './UI/SectionHeader.jsx';
import Card from './UI/Card.jsx';
import { recipes } from '../data/recipes.js';

export default function Recipes() {
  return (
    <div>
      <SectionHeader title="Recipes" subtitle="Simple, balanced meals" />
      <div className="grid">
        {recipes.map((r) => (
          <Card key={r.title} title={r.title}>
            <p><strong>Carbs:</strong> {r.carbs}</p>
            <ol className="list">
              {r.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
            <p><small className="muted">{r.tip}</small></p>
          </Card>
        ))}
      </div>
      <Card>
        <small className="muted">Adjust portions to your needs and consult a professional if unsure.</small>
      </Card>
    </div>
  );
}
