import React from 'react';
import SectionHeader from './UI/SectionHeader.jsx';
import Card from './UI/Card.jsx';
import { NavLink } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <SectionHeader title="Welcome, from Medicia" subtitle="Gentle guidance for daily care" />
      <Card>
        <p>Hi Mama, this is your companion app. Tap a section to explore foods, simple meals, faith, logs, and reminders.</p>
      </Card>
      <div className="grid" style={{ marginTop: '1rem' }}>
        <Card title="Foods & Drinks">
          <p>See options that support steady energy.</p>
          <NavLink to="/foods"><button>Open Foods</button></NavLink>
        </Card>
        <Card title="Recipes">
          <p>Quick, balanced meals with simple steps.</p>
          <NavLink to="/recipes"><button>Open Recipes</button></NavLink>
        </Card>
        <Card title="Herbal & Wellness">
          <p>Gentle, general wellness ideas and herbs used traditionally.</p>
          <NavLink to="/wellness"><button>Open Wellness</button></NavLink>
        </Card>
        <Card title="Faith">
          <p>Bible verses and prayers for healing and strength.</p>
          <NavLink to="/faith"><button>Open Faith</button></NavLink>
        </Card>
        <Card title="Logbook">
          <p>Record your blood sugar checks for your own tracking.</p>
          <NavLink to="/logbook"><button>Open Logbook</button></NavLink>
        </Card>
        <Card title="Reminders">
          <p>Set notifications for walks and checks.</p>
          <NavLink to="/reminders"><button>Open Reminders</button></NavLink>
        </Card>
      </div>
    </div>
  );
}
