import React from 'react';
import SectionHeader from './UI/SectionHeader.jsx';
import Card from './UI/Card.jsx';
import ListItem from './UI/ListItem.jsx';
import { foods } from '../data/foods.js';

export default function Foods() {
  return (
    <div>
      <SectionHeader title="Foods & drinks" subtitle="General options that often fit diabetes-friendly eating" />
      <div className="grid">
        <Card title="Often good choices">
          <ul className="list">
            {foods.good.map((f) => <ListItem key={f.name} label={f.name} note={f.note} />)}
          </ul>
        </Card>
        <Card title="Drinks">
          <ul className="list">
            {foods.drinks.map((d) => <ListItem key={d.name} label={d.name} note={d.note} />)}
          </ul>
        </Card>
        <Card title="Limit or watch">
          <ul className="list">
            {foods.limit.map((l) => <ListItem key={l.name} label={l.name} note={l.note} />)}
          </ul>
        </Card>
      </div>
      <Card>
        <small className="muted">
          This is general information only. For personal medical advice, talk to a healthcare professional.
        </small>
      </Card>
    </div>
  );
}
