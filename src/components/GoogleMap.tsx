interface GoogleMapProps {
  title?: string;
  zoom?: number;
  height?: string;
  query?: string;
}

// Free Google Maps embed — no API key required for iframe embed
// For production with API key: https://www.google.com/maps/embed/v1/place?key=YOUR_KEY&q=...
export default function GoogleMap({
  title = 'DFI Location',
  zoom = 15,
  height = '400px',
  query = 'Department of Factories Inspectorate Ghana Accra',
}: GoogleMapProps) {
  // Public embed — no API key required, fully free
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=m&z=${zoom}&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="gmap-container w-full" style={{ height }}>
      <iframe
        title={title}
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0, display: 'block' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
