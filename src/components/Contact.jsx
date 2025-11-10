import React from 'react';

export default function Contact() {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Contact Us</h2>
      <p>
        Phone: +250 788 123 456<br />
        Email: info@nyungwehotel.com<br />
        Location: Nyungwe National Park, Rwanda
      </p>
      <iframe
        title="Hotel Location"
        src="https://www.openstreetmap.org/export/embed.html?bbox=28.9000%2C-2.4800%2C29.2000%2C-2.2800&amp;layer=mapnik"
        style={{ width: '100%', height: '300px', border: '1px solid #ccc', borderRadius: '8px' }}
        allowFullScreen
      ></iframe>
    </div>
  );
}
