import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import "leaflet-geosearch/dist/geosearch.css";
import { GetLocation } from "./SearchLocation";
import { Box, Text } from "@chakra-ui/react";
import { sikaai_colors } from "@sikaai/theme/color";
import "./index.css";
import { LatLng, LatLngExpression, divIcon } from "leaflet";
import { Dispatch, SetStateAction } from "react";

interface Props {
  markers: LatLng | undefined;
  initalValue: LatLngExpression;
  setMarkers: Dispatch<SetStateAction<LatLng | undefined>>;
  isDisabled?: boolean;
}

const svgIcon = divIcon({
  html: `
  <svg xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4c-7.73 0-14 6.27-14 14 0 10.5 14 26 14 26s14-15.5 14-26c0-7.73-6.27-14-14-14zm0 19c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" fill="#1E85C7"/>
    <path d="M0 0h48v48h-48z" fill="none" />
  </svg>`,
  className: "svg-icon",
  iconSize: [46, 46],
  iconAnchor: [20, 46],
});

function MapComponentLeaflet({
  markers,
  setMarkers,
  initalValue,
  isDisabled,
}: Props) {
  return (
    <Box mt={6} borderRadius={"2xl"}>
      <Text mb={5} fontSize={"xl"} color={sikaai_colors.primary_500}>
        Map Preview
      </Text>
      <MapContainer
        center={initalValue as LatLngExpression}
        zoom={13}
        zoomControl={isDisabled ? false : true}
        scrollWheelZoom={isDisabled ? false : true}
        className="markercluster-map"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {!isDisabled && (
          <GetLocation setMarkers={setMarkers} markers={markers} />
        )}
        {markers && (
          <Marker
            key={`marker-${markers.lat}-${markers.lng}`}
            position={[markers?.lat, markers?.lng]}
            icon={svgIcon}
          />
        )}
      </MapContainer>
    </Box>
  );
}

export default MapComponentLeaflet;
