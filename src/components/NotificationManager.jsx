import React, { useEffect, useState } from 'react';

export default function NotificationManager() {
  const [enabled, setEnabled] = useState(Notification.permission === 'granted');

  useEffect(() => {
    const id = setInterval(() => {
      // Check day/time for walk reminders: Monday & Thursday mornings (08:00 local)
      const now = new Date();
      const day = now.getDay(); // 1 = Monday, 4 = Thursday
      const hour = now.getHours();
      const minute = now.getMinutes();

      if (!enabled) return;

      if ((day === 1 || day === 4) && hour === 8 && minute === 0) {
        send('Walk reminder', 'It’s time for your morning walk. Enjoy a gentle pace.');
      }

      // Check sugar reminder: every day at 7:30 (example)
      if (hour === 7 && minute === 30) {
        send('Blood sugar check', 'Remember to check your blood sugar when ready.');
      }
    }, 60 * 1000); // check every minute

    return () => clearInterval(id);
  }, [enabled]);

  const request = async () => {
    try {
      const perm = await Notification.requestPermission();
      setEnabled(perm === 'granted');
      if (perm === 'granted') {
        send('Notifications enabled', 'You will receive gentle reminders at set times.');
      }
    } catch {}
  };

  const send = (title, body) => {
    try {
      new Notification(title, { body, icon: '/icons/icon-192.png' });
    } catch {}
  };

  return (
    <div className="input-row">
      <button onClick={request}>{enabled ? 'Notifications enabled' : 'Enable notifications'}</button>
      <small className="muted">Make sure the app is open or installed for reliable reminders.</small>
    </div>
  );
}
