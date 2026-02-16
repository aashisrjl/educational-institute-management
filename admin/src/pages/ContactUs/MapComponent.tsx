import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { LatLngExpression } from "leaflet";
import L from "leaflet";

interface ILatlongData {
  longitude: number;
  latitude: number;
}

const svgIcon = L.divIcon({
  html: `
  <svg xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4c-7.73 0-14 6.27-14 14 0 10.5 14 26 14 26s14-15.5 14-26c0-7.73-6.27-14-14-14zm0 19c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" fill="#1E85C7"/>
    <path d="M0 0h48v48h-48z" fill="none" />
  </svg>`,
  className: "svg-icon",
  iconSize: [46, 46],
  iconAnchor: [20, 46],
});

function MapComponent({ latitude, longitude }: ILatlongData) {
  function SetViewOnClick({ coords }: { coords: LatLngExpression }) {
    const map = useMap();
    map.setView(coords, map.getZoom());

    return null;
  }
  return (
    <MapContainer
      center={[longitude, latitude]}
      zoom={15}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://mt.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
      />
      <Marker icon={svgIcon} position={[longitude, latitude]}>
        <Popup>Saral Shikshya</Popup>
      </Marker>
      <SetViewOnClick coords={[longitude, latitude]} />
    </MapContainer>
  );
}

export default MapComponent;
