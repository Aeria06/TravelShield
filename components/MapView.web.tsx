import React from 'react';

// Web-only implementation - no react-native-maps imports
const MapView = ({ children, style, ...props }: any) => (
  <div style={style}>
    <div style={{ 
      width: '100%', 
      height: '100%', 
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid #ccc',
      position: 'relative'
    }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Map View (Web version)</p>
        <p style={{ margin: '8px 0 0 0', fontSize: '14px', color: '#666' }}>Use Google Maps or another web mapping service</p>
      </div>
      {children}
    </div>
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
