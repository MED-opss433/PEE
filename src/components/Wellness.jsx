import React from 'react';
import SectionHeader from './UI/SectionHeader.jsx';
import Card from './UI/Card.jsx';
import ListItem from './UI/ListItem.jsx';

const gentleIdeas = [
  { label: 'Herbal teas', note: 'Cinnamon, ginger, moringa leaves are traditionally used; keep unsweetened.' },
  { label: 'Hydration', note: 'Consistent water intake across the day supports overall wellness.' },
  { label: 'Light activity', note: 'Short walks help energy and mood—choose a safe, comfortable pace.' },
  { label: 'Meal rhythm', note: 'Regular meals can support steadier energy.' },
  { label: 'Sleep routine', note: 'Wind-down habits (quiet, dim lights) can support rest.' }
];

export default function Wellness() {
  return (
    <div>
      <SectionHeader title="Herbal & wellness" subtitle="Gentle, general ideas used traditionally" />
      <Card title="Everyday wellness">
        <ul className="list">
          {gentleIdeas.map((i) => <ListItem key={i.label} label={i.label} note={i.note} />)}
        </ul>
      </Card>
      <Card>
        <small className="muted">
          Herbal ideas are traditional and general. This is not medical advice. If considering herbs or remedies, please
          check with a healthcare professional—especially if taking medications.
        </small>
      </Card>
    </div>
  );
}
