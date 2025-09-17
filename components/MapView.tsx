import React from 'react';
import { Platform } from 'react-native';

// Platform-specific imports
let MapView: any;
let Marker: any;
let Polyline: any;
let Polygon: any;
let Circle: any;
let PROVIDER_GOOGLE: any;
let PROVIDER_DEFAULT: any;

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
if (Platform.OS === 'web') {
  // For web, use a Google Maps embed
  MapView = ({ style, ...props }: any) => (
    <div style={{ ...style, width: '100%', height: '100%' }}>
      <iframe
        title="Google Map"
        width="100%"
        height="100%"
        frameBorder="0"
        style={{ border: 0, borderRadius: 12 }}
        src={`https://www.google.com/maps/embed/v1/view?key=${GOOGLE_MAPS_API_KEY}&center=37.7749,-122.4194&zoom=12&maptype=roadmap`}
        allowFullScreen
      />
    </div>
  );
  
  Marker = ({ coordinate, title, pinColor, ...props }: any) => (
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

  Polyline = ({ coordinates, strokeColor, strokeWidth, ...props }: any) => (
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

  Polygon = () => null;
  Circle = () => null;
  PROVIDER_GOOGLE = 'google';
  PROVIDER_DEFAULT = 'default';
} else {
  // For native platforms, use react-native-maps
  const RNMaps = require('react-native-maps');
  MapView = RNMaps.default;
  Marker = RNMaps.Marker;
  Polyline = RNMaps.Polyline;
  Polygon = RNMaps.Polygon;
  Circle = RNMaps.Circle;
  PROVIDER_GOOGLE = RNMaps.PROVIDER_GOOGLE;
  PROVIDER_DEFAULT = RNMaps.PROVIDER_DEFAULT;
}

// Export everything that react-native-maps exports
export default MapView;
export { MapView, Marker, Polyline, Polygon, Circle, PROVIDER_GOOGLE, PROVIDER_DEFAULT };
