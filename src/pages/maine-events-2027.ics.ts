import { events } from '../data/maineEvents2027';

export function GET() {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Maine Dispensary Guide//Events 2027//EN'];
  for (const event of events) {
    // All-day calendar entries end at the start of the following day.
    const end = new Date(event.end);
    end.setUTCDate(end.getUTCDate() + 1);
    lines.push('BEGIN:VEVENT', 'UID:' + event.id + '-2027@mainedispensaryguide.com',
      'DTSTAMP:20261224T000000Z', 'SUMMARY:' + event.name,
      'DTSTART;VALUE=DATE:' + event.start.replaceAll('-', ''),
      'DTEND;VALUE=DATE:' + end.toISOString().slice(0, 10).replaceAll('-', ''),
      'LOCATION:' + event.venue + '\\, ' + event.city + '\\, ME',
      'URL:' + event.url, 'END:VEVENT');
  }
  return new Response([...lines, 'END:VCALENDAR', ''].join('\r\n'), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' }
  });
}
