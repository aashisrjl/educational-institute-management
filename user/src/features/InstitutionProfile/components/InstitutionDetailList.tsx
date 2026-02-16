import { Box, HStack, ListItem, Text, UnorderedList } from '@chakra-ui/react';
import React from 'react';

export const InstitutinDetailList = ({
  icon,
  title,
  data,
  objectData,
}: {
  icon: React.ReactNode;
  title: string;
  data?: string[];
  objectData?: { id: number; name: string }[];
}) => {
  return (
    <HStack gap={4}>
      <HStack gap={2} alignSelf={'start'}>
        {icon}
        <Text fontWeight={500}>{title}:</Text>
      </HStack>
      <UnorderedList
        display={'flex'}
        gap={2}
        m={0}
        px={1}
        color={'secondaryColor'}
        flexWrap={'wrap'}
        textStyle={'cardContent'}
        fontWeight={500}
      >
        {data?.map(
          (content, index) =>
            content && (
              <ListItem
                display={'flex'}
                key={content + index}
                alignItems={'center'}
                gap={1}
              >
                <Box
                  width={'6px'}
                  height={'6px'}
                  rounded={'full'}
                  background={'secondaryColor'}
                  flexShrink={0}
                ></Box>
                <Text noOfLines={1} wordBreak={'break-all'} whiteSpace={'wrap'}>
                  {content}
                </Text>
              </ListItem>
            ),
        )}
        {objectData?.map(({ name, id }) => (
          <ListItem display={'flex'} key={id} alignItems={'center'} gap={1}>
            <Box
              width={'6px'}
              height={'6px'}
              rounded={'full'}
              background={'secondaryColor'}
              flexShrink={0}
            ></Box>
            <Text noOfLines={1} wordBreak={'break-all'} whiteSpace={'wrap'}>
              {name}
            </Text>
          </ListItem>
        ))}
      </UnorderedList>
    </HStack>
  );
};
