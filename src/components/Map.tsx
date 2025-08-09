import { useRef, useEffect, useState } from 'react';
import Map, { NavigationControl, ScaleControl, Marker, GeolocateControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

interface MapComponentProps {
  initialViewState?: {
    longitude: number;
    latitude: number;
    zoom: number;
  };
}

interface UserLocation {
  longitude: number;
  latitude: number;
}

const MapComponent = ({ 
  initialViewState = {
    longitude: 139.6917,
    latitude: 35.6895,
    zoom: 10
  }
}: MapComponentProps) => {
  const mapRef = useRef<any>(null);
  const [viewState, setViewState] = useState(initialViewState);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);

  const apiKey = import.meta.env.VITE_MAPTILER_API_KEY || 'YOUR_MAPTILER_API_KEY';
  const mapStyle = `https://api.maptiler.com/maps/streets-v2/style.json?key=${apiKey}`;

  useEffect(() => {
    if (!import.meta.env.VITE_MAPTILER_API_KEY) {
      console.warn('MapTiler API key is not set. Please set VITE_MAPTILER_API_KEY in your .env file');
    }
    
    // ページ読み込み時に自動的に現在地を取得
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { longitude, latitude } = position.coords;
          setUserLocation({ longitude, latitude });
          setViewState({
            longitude,
            latitude,
            zoom: 15
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          // エラーの場合はデフォルトの位置（東京）を表示
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      );
    } else {
      console.warn('Geolocation is not supported by this browser.');
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Map
        ref={mapRef}
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        style={{ width: '100%', height: '100%' }}
        mapStyle={mapStyle}
        mapLib={import('maplibre-gl')}
      >
        <NavigationControl position="top-right" />
        <ScaleControl />
        
        <GeolocateControl
          position="top-right"
          trackUserLocation
          onGeolocate={(e) => {
            setUserLocation({
              longitude: e.coords.longitude,
              latitude: e.coords.latitude
            });
          }}
        />
        
        {userLocation && (
          <Marker
            longitude={userLocation.longitude}
            latitude={userLocation.latitude}
            anchor="bottom"
          >
            <div style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              backgroundColor: '#007cbf',
              border: '3px solid white',
              boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }} />
          </Marker>
        )}
      </Map>
    </div>
  );
};

export default MapComponent;