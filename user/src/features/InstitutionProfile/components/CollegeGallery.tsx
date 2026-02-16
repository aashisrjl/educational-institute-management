import { Box, Flex, Image, SimpleGrid, Text, VStack } from '@chakra-ui/react';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useState } from 'react';
import { generatePath, Link, useParams } from 'react-router-dom';
import {
  GalleryType,
  InstitutionParamsType,
  SectionHeaderContentType,
} from '../types';
import { ImagePreview } from '@eduPlatform/components/ImagePreview';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';

export const CollegeGallery = ({
  galleryData,
  isNotExpandable,
  siteHeaderContent,
}: {
  galleryData: GalleryType[];
  isNotExpandable?: boolean;
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const { slug } = useParams<InstitutionParamsType>();
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  const [isEnlarged, setEnlarged] = useState<{ [x: number]: boolean }>();
  return (
    <VStack pb={{ base: 10, lg: 20 }} gap={8}>
      <SectionHead
        title={siteHeaderContent?.site_title}
        caption={siteHeaderContent?.site_content}
        header="GALLERY"
      />
      {!galleryData?.length ? (
        <NotFound />
      ) : (
        <SimpleGrid
          columns={{ base: 1, md: 2, xl: 3 }}
          rowGap={8}
          columnGap={8}
        >
          {galleryData?.map(({ description, id, image, title }) => (
            <Box
              onClick={() => setEnlarged({ [id]: true })}
              cursor={isNotExpandable ? 'pointer' : 'default'}
              key={id}
              position={'relative'}
              display={'flex'}
              justifyContent={'center'}
            >
              <Image
                src={imagePath(image)}
                width={{
                  base: 80,
                  sm: '400px',
                  md: 72,
                  lg: 80,
                  xl: 80,
                  '2xl': 96,
                }}
                height={{
                  base: '284px',
                  sm: '354px',
                  md: 64,
                  lg: '284px',
                  xl: '284px',
                  '2xl': '340px',
                }}
                borderRadius={'24px'}
              />
              <VStack
                position={'absolute'}
                bottom={6}
                left={6}
                color={'white'}
                gap={0}
                alignItems={'start'}
              >
                <Text fontWeight={500}>{title}</Text>
                <Text fontSize={18} fontWeight={800}>
                  {description}
                </Text>
              </VStack>
              {isNotExpandable && (
                <ImagePreview
                  onClose={() => setEnlarged({ [id]: false })}
                  onOpen={() => setEnlarged({ [id]: true })}
                  isOpen={isEnlarged ? isEnlarged[id] : false}
                  title={title}
                  image={image}
                  height={{ md: '650px' }}
                />
              )}
            </Box>
          ))}
        </SimpleGrid>
      )}
      {!isNotExpandable && galleryData?.length > 2 && (
        <Flex
          as={Link}
          textDecoration={'underline'}
          justifyContent={'center'}
          mt={4}
          fontSize={'sm'}
          color={'primaryColor'}
          to={{
            pathname: generatePath(
              ROUTES.INSTITUTION.generateFullPath('GALLERY'),
              { entity_type: entity_type, slug },
            ),
          }}
        >
          View All Gallery
        </Flex>
      )}
    </VStack>
  );
};
