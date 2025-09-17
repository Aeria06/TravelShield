import React from 'react';
import Constants from 'expo-constants';
const GOOGLE_MAPS_API_KEY = Constants?.expoConfig?.extra?.GOOGLE_MAPS_API_KEY;
console.log('Google Maps API Key:', GOOGLE_MAPS_API_KEY);
const DEFAULT_CENTER = { lat: 37.7749, lng: -122.4194 }; // San Francisco
const DEFAULT_ZOOM = 12;

const MapView = ({ style, center = DEFAULT_CENTER, zoom = DEFAULT_ZOOM, ...props }: any) => (
  <div style={{ ...style, width: '100%', height: '100%' }}>
    <iframe
      title="Google Map"
      width="100%"
      height="100%"
      frameBorder="0"
      style={{ border: 0 }}
      src={`https://www.google.com/maps/embed/v1/view?key=${GOOGLE_MAPS_API_KEY}&center=${center.lat},${center.lng}&zoom=${zoom}&maptype=roadmap`}
      allowFullScreen
    />
  </div>
);

const Marker = ({ coordinate, title, pinColor, ...props }: any) => (
  <div style={{
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: pinColor === '#10B981' ? '#10B981' : pinColor === '#EF4444' ? '#EF4444' : 'red',
    borderRadius: '50%',
    width: 20,
    height: 20,
    border: '2px solid white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
  }} title={title} />
);

const Polyline = ({ coordinates, strokeColor, strokeWidth, ...props }: any) => (
  <div style={{
    position: 'absolute',
    top: '50%',
    left: '20%',
    width: '60%',
    height: '4px',
    backgroundColor: strokeColor || '#2563EB',
    borderRadius: '2px',
    opacity: 0.7
  }} />
);

const Polygon = () => null;
const Circle = () => null;
const PROVIDER_GOOGLE = 'google';
const PROVIDER_DEFAULT = 'default';

// Export everything that react-native-maps exports
export default MapView;
export { MapView, Marker, Polyline, Polygon, Circle, PROVIDER_GOOGLE, PROVIDER_DEFAULT };
