import {
  Box,
  Button,
  Divider,
  HStack,
  Image,
  Text,
  VStack,
} from '@chakra-ui/react';
import {
  BottomDesign,
  BottomDesignLight,
  TopDesign,
} from '@eduPlatform/assets/images';
import { BookIcon } from '@eduPlatform/assets/svg';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArtifactsType } from '../types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useGenerateState } from '../hooks/customHooks/useGenerateState';
import { imagePath } from '@eduPlatform/utility/imagePath';

export const PopularBooks = ({
  popularBooks,
}: {
  popularBooks: ArtifactsType[];
}) => {
  const color = [
    { iconColor: '#E37125', bg: 'primary.50' },
    { iconColor: '#1E85C7', bg: 'secondary.50' },
  ];
  const state = useGenerateState();
  return (
    <VStack alignItems={'start'} width={'100%'} gap={6}>
      <HStack width={'100%'} justifyContent={'space-between'}>
        <VStack alignItems={'start'}>
          <Text textStyle={'sectionHeading'} wordBreak={'break-word'}>
            Most popular
          </Text>
          <Text color={'gray.600'} wordBreak={'break-word'}>
            Books that might interests you
          </Text>
        </VStack>
        <Text
          as={Link}
          fontSize={'sm'}
          color={'primary.500'}
          textDecoration={'underline'}
          to={ROUTES.PROTECTED.generateFullPath('BOOKS')}
          state={state}
        >
          View all
        </Text>
      </HStack>
      {popularBooks && (
        <HStack
          width={'100%'}
          justifyContent={'space-between'}
          gap={8}
          flexDirection={{ base: 'column', lg: 'row' }}
          alignItems={'start'}
        >
          <VStack
            flex={{ lg: '55%' }}
            bg={'white'}
            position={'relative'}
            rounded={'lg'}
            width={'100%'}
          >
            <Text
              fontWeight={700}
              color={'white'}
              fontSize={24}
              position={'absolute'}
              top={{ base: 2, sm: 4, xl: 6 }}
              right={10}
              zIndex={1}
            >
              {'01'}
            </Text>
            <Image
              src={TopDesign}
              position={'absolute'}
              right={0}
              roundedTopRight={'lg'}
            />
            <HStack
              h={{ base: '680px', sm: '580px' }}
              px={6}
              gap={8}
              w={'100%'}
              flexDirection={{ base: 'column', sm: 'row' }}
              justifyContent={{ base: 'center', sm: 'start' }}
            >
              <Box py={10} px={3} bgColor={'secondary.50'} rounded={'16px'}>
                <BookIcon
                  height="200"
                  width={'150'}
                  color={color[0].iconColor}
                />
              </Box>

              <VStack alignItems={'start'} gap={6}>
                <VStack alignItems={'start'} gap={4}>
                  <Text fontWeight={800} fontSize={'2xl'}>
                    {popularBooks[0]?.title}
                  </Text>
                  <Text noOfLines={4}>{popularBooks[0]?.description}</Text>
                </VStack>
                <Button
                  as={'a'}
                  href={imagePath(popularBooks[0]?.file)}
                  target="_blank"
                >
                  Read Book
                </Button>
              </VStack>
            </HStack>
            <Image
              src={BottomDesignLight}
              position={'absolute'}
              left={0}
              bottom={0}
              roundedBottomLeft={'lg'}
            />
            <Image
              src={BottomDesign}
              position={'absolute'}
              left={0}
              bottom={0}
              roundedBottomLeft={'lg'}
            />
          </VStack>
          {popularBooks.length > 1 && (
            <VStack
              flex={{ lg: '45%' }}
              gap={6}
              width={'100%'}
              alignItems={'start'}
            >
              {popularBooks
                ?.slice(0, 3)
                ?.map(({ id, title, description, file, author }, index) => (
                  <React.Fragment key={id}>
                    {index !== 0 && (
                      <HStack
                        gap={4}
                        width={'100%'}
                        as={'a'}
                        href={imagePath(file)}
                        target="_blank"
                        cursor={'pointer'}
                      >
                        <Box
                          py={10}
                          px={3}
                          bgColor={'gray.50'}
                          rounded={'16px'}
                        >
                          <BookIcon
                            height="160"
                            color={color[index % color.length].iconColor}
                          />
                        </Box>

                        <VStack width={'100%'} alignItems={'start'}>
                          <HStack
                            width={'100%'}
                            justifyContent={'space-between'}
                            alignItems={'start'}
                          >
                            <VStack alignItems={'start'}>
                              <Text fontWeight={500}>{title}</Text>
                              <Text
                                color={'gray.600'}
                                fontSize={'sm'}
                                fontWeight={500}
                              >
                                {author}
                              </Text>
                            </VStack>
                            <Text
                              fontWeight={700}
                              color={'primary.100'}
                              fontSize={24}
                            >
                              {index < 10 ? '0' + (index + 1) : index + 1}
                            </Text>
                          </HStack>
                          <Text fontSize={'sm'} noOfLines={2}>
                            {description}
                          </Text>
                        </VStack>
                      </HStack>
                    )}
                    {index !== 0 && index !== popularBooks?.length - 1 && (
                      <Divider borderColor={'gray.300'} />
                    )}
                  </React.Fragment>
                ))}
            </VStack>
          )}
        </HStack>
      )}
    </VStack>
  );
};
