import { Badge, HStack } from '@chakra-ui/react';

export const ComparisionBadge = ({ badgeText }: { badgeText: string[] }) => {
  return (
    <HStack
      flex={'50%'}
      px={{ base: 2, md: 5 }}
      py={2}
      overflowX={'hidden'}
      height={'100%'}
      flexWrap={'wrap'}
    >
      {!badgeText.length ? (
        <Badge
          textTransform={'capitalize'}
          px={4}
          py={2}
          fontWeight={500}
          color={'secondaryColor'}
          fontSize={'sm'}
          background={'secondary.50'}
          width={'min-content'}
          rounded={'md'}
        >
          - -
        </Badge>
      ) : (
        badgeText?.map((text, index) => (
          <Badge
            key={text + index}
            textTransform={'capitalize'}
            px={4}
            py={1}
            fontWeight={500}
            color={'secondaryColor'}
            fontSize={'sm'}
            background={'secondary.50'}
            whiteSpace={'wrap'}
            rounded={'md'}
          >
            {text ?? '- -'}
          </Badge>
        ))
      )}
    </HStack>
  );
};
