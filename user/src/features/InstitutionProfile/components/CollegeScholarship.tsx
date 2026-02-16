import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { InstitutionScholarship } from '@eduPlatform/assets/images';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useNavigate, useParams } from 'react-router-dom';
import { InstitutionParamsType, SectionHeaderContentType } from '../types';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';

export const CollegeScholarShip = ({
  siteHeaderContent,
}: {
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const { slug } = useParams<InstitutionParamsType>();
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  const navigate = useNavigate();
  return (
    <Box width={'100%'} py={{ base: 8, lg: 20 }}>
      <HStack
        px={{ base: 8, lg: 20 }}
        py={24}
        background={'gray.50'}
        borderRadius={'2xl'}
        gap={5}
        justifyContent={{ base: 'center', xl: 'space-between' }}
        flexWrap={{ base: 'wrap', md: 'nowrap' }}
      >
        <VStack
          alignItems={{ base: 'center', md: 'start' }}
          width={{ base: '100%', md: '50%' }}
          gap={5}
        >
          <VStack alignItems={{ md: 'start' }}>
            <Text
              textTransform={'uppercase'}
              textStyle={'sectionBadge'}
              textAlign={{ base: 'center', md: 'start' }}
            >
              Scholarship
            </Text>
            <Text
              textStyle={'sectionHeading'}
              wordBreak={'break-word'}
              textAlign={{ base: 'center', md: 'start' }}
            >
              {siteHeaderContent?.site_title}
            </Text>
          </VStack>
          <Text
            textStyle={'cardContent'}
            wordBreak={'break-word'}
            textAlign={{ base: 'center', md: 'justify' }}
          >
            {siteHeaderContent?.site_content}
          </Text>
          <Button
            variant={'outline'}
            onClick={() =>
              navigate({
                pathname: pathWithTrailingSlash(
                  ROUTES.INSTITUTION.generateFullPath('SCHOLARSHIP'),
                  { entity_type, slug },
                ),
              })
            }
          >
            View all Scholarship
          </Button>
        </VStack>
        <Image src={InstitutionScholarship} width={{ base: 40, md: 48 }} />
      </HStack>
    </Box>
  );
};
