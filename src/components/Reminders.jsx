import React, { useState } from 'react';
import SectionHeader from './UI/SectionHeader.jsx';
import Card from './UI/Card.jsx';
import NotificationManager from './NotificationManager.jsx';

export default function Reminders() {
  const [walkTimes, setWalkTimes] = useState({ monday: '08:00', thursday: '08:00' });
  const [checkTime, setCheckTime] = useState('07:30');

  return (
    <div>
      <SectionHeader title="Reminders" subtitle="Enable notifications for walks and checks" />
      <Card title="Notification settings">
        <NotificationManager />
        <small className="muted">Times shown below are adjustable for your routine (display only).</small>
      </Card>
      <div className="grid">
        <Card title="Walks (display)">
          <div className="input-row">
            <label>Monday</label>
            <input type="time" value={walkTimes.monday} onChange={(e) => setWalkTimes({ ...walkTimes, monday: e.target.value })} />
          </div>
          <div className="input-row">
            <label>Thursday</label>
            <input type="time" value={walkTimes.thursday} onChange={(e) => setWalkTimes({ ...walkTimes, thursday: e.target.value })} />
          </div>
          <small className="muted">The notification component uses default times for reliability.</small>
        </Card>
        <Card title="Blood sugar check (display)">
          <div className="input-row">
            <label>Daily time</label>
            <input type="time" value={checkTime} onChange={(e) => setCheckTime(e.target.value)} />
          </div>
        </Card>
      </div>
      <Card>
        <small className="muted">
          Notifications depend on device settings and browser support. Installed PWAs often deliver more reliably.
        </small>
      </Card>
    </div>
  );
}
