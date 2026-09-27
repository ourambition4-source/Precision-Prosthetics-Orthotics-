import React, { useState, useEffect } from 'react';

interface AnnouncementEvent {
  message: string;
  priority: 'polite' | 'assertive';
  id: number;
}

// Global emitter for screen reader announcements
type AnnounceListener = (announcement: AnnouncementEvent) => void;
const listeners = new Set<AnnounceListener>();
let announcementCounter = 0;

export function announceToScreenReader(message: string, priority: 'polite' | 'assertive' = 'polite') {
  announcementCounter++;
  const event: AnnouncementEvent = { message, priority, id: announcementCounter };
  listeners.forEach(fn => fn(event));
}

export const ScreenReaderAnnouncer: React.FC = () => {
  const [politeMessage, setPoliteMessage] = useState<string>('');
  const [assertiveMessage, setAssertiveMessage] = useState<string>('');

  useEffect(() => {
    const handleAnnouncement = (event: AnnouncementEvent) => {
      if (event.priority === 'assertive') {
        setAssertiveMessage(event.message);
        // Clear after announcement is registered by assistive tech
        setTimeout(() => setAssertiveMessage(''), 1000);
      } else {
        setPoliteMessage(event.message);
        setTimeout(() => setPoliteMessage(''), 1000);
      }
    };

    listeners.add(handleAnnouncement);
    return () => {
      listeners.delete(handleAnnouncement);
    };
  }, []);

  return (
    <div className="sr-only" aria-hidden="false">
      {/* Polite Live Region for standard updates */}
      <div 
        id="sr-polite-region" 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
      >
        {politeMessage}
      </div>

      {/* Assertive Live Region for high-priority clinical notifications */}
      <div 
        id="sr-assertive-region" 
        role="alert" 
        aria-live="assertive" 
        aria-atomic="true"
      >
        {assertiveMessage}
      </div>
    </div>
  );
};
