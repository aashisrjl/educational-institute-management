import { Box, VStack } from '@chakra-ui/react';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';
import '../style/index.css';
import { LocationType, SectionHeaderContentType } from '../types';
import { NotFound } from '@eduPlatform/components/ErrorPage';

export const InstitutionLocation = ({
  location,
  siteHeaderContent,
}: {
  location: LocationType;
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const { latitude, longitude } = location;
  const svgIcon = L.divIcon({
    html: `
    <svg xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4c-7.73 0-14 6.27-14 14 0 10.5 14 26 14 26s14-15.5 14-26c0-7.73-6.27-14-14-14zm0 19c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" fill="#1E85C7"/>
      <path d="M0 0h48v48h-48z" fill="none" />
    </svg>`,
    className: 'svg-icon',
    iconSize: [46, 46],
    iconAnchor: [20, 46],
  });
  return (
    <VStack pb={{ base: 10, lg: 20 }} width={'100%'} zIndex={0} gap={8}>
      <SectionHead
        title={siteHeaderContent?.site_title}
        caption={siteHeaderContent?.site_content}
        header="LOCATION"
      />
      {latitude && longitude ? (
        <Box display={'flex'} width={'100%'}>
          <MapContainer
            center={[Number(latitude), Number(longitude)]}
            zoomControl={true}
            dragging={true}
            zoom={16}
            minZoom={13}
            scrollWheelZoom={true}
            className="markercluster-map"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {location?.longitude && location?.latitude && (
              <Marker
                icon={svgIcon}
                key={`marker-${latitude}-${longitude}`}
                position={[Number(latitude), Number(longitude)]}
              />
            )}
          </MapContainer>
        </Box>
      ) : (
        <NotFound />
      )}
    </VStack>
  );
};
