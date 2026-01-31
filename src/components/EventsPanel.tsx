import React from 'react';
import './EventsPanel.css';

interface Event {
  id: string;
  name: string;
  type: string;
  impact: number;
  affected_regions: string[];
  affected_crops: string[];
  description: string;
}

interface EventsPanelProps {
  events: Event[];
}

const EventsPanel: React.FC<EventsPanelProps> = ({ events }) => {
  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'disaster': return '🌪️';
      case 'economic': return '💰';
      case 'positive': return '🌟';
      default: return '📢';
    }
  };

  const getImpactColor = (impact: number) => {
    if (impact > 1.2) return 'high-impact';
    if (impact > 1.1) return 'medium-impact';
    return 'low-impact';
  };

  return (
    <div className="events-panel">
      <h3>Current Events</h3>
      {events.length === 0 ? (
        <p className="no-events">No current events affecting predictions</p>
      ) : (
        <div className="events-list">
          {events.map(event => (
            <div key={event.id} className={`event-card ${getImpactColor(event.impact)}`}>
              <div className="event-header">
                <span className="event-icon">{getEventTypeIcon(event.type)}</span>
                <h4>{event.name}</h4>
                <span className="event-impact">Impact: {event.impact}x</span>
              </div>
              
              <p className="event-description">{event.description}</p>
              
              <div className="event-details">
                <div className="affected-regions">
                  <strong>Affected Regions:</strong>
                  <span>{event.affected_regions.join(', ')}</span>
                </div>
                <div className="affected-crops">
                  <strong>Affected Crops:</strong>
                  <span>{event.affected_crops.join(', ')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventsPanel;