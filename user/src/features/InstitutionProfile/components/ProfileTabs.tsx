import { Button, HStack, IconButton } from '@chakra-ui/react';
import { HeaderType } from '../types';
import { headerTitle } from '../constants';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from '@eduPlatform/assets/svg';
import { scrollHorizontally } from '@eduPlatform/utility/scrollFunction';
import { useCheckOverflow } from '@eduPlatform/hooks/useCheckOverflow';

export const ProfileTabs = ({
  collegeHeader,
  isAtTop,
}: {
  collegeHeader: HeaderType[];
  isAtTop?: boolean;
}) => {
  const [tabIndex, setTabIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isAtLeft, setAtLeft] = useState(true);
  const [isAtRight, setAtRight] = useState(false);
  const checkOverflow = useCheckOverflow({ scrollRef, setAtLeft, setAtRight });

  const leftScroll = () => {
    scrollHorizontally({
      direction: 'left',
      scrollRef,
      setAtLeft,
      setAtRight,
    });
  };

  const rightScroll = () => {
    scrollHorizontally({
      direction: 'right',
      scrollRef,
      setAtLeft,
      setAtRight,
    });
  };

  useEffect(() => {
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => {
      window.removeEventListener('resize', checkOverflow);
    };
  }, [collegeHeader]);

  return (
    <HStack
      py={isAtTop ? 0 : 2}
      width={'100%'}
      bg={'white'}
      transition={'all 0.3s ease'}
      position={isAtTop ? 'fixed' : 'static'}
      top={10}
      pt={isAtTop ? 4 : 0}
      zIndex={1}
      px={{ base: 6, sm: 10, md: 24, lg: 28, xl: 32, '2xl': 56 }}
    >
      {!isAtLeft && (
        <IconButton
          onClick={leftScroll}
          variant={'light'}
          icon={<ArrowLeft width={12} />}
          aria-label="next"
          size={'xs'}
          zIndex={2}
          left={0}
          color={'gray.800'}
        />
      )}
      <HStack
        justifyContent={collegeHeader.length > 4 ? 'space-between' : 'unset'}
        borderBottomWidth={'1px'}
        borderColor={'gray.100'}
        overflowX={'auto'}
        ref={scrollRef}
        width={'100%'}
        sx={{
          '&::-webkit-scrollbar': {
            display: 'none',
          },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
          '&::-ms-scrollbar': {
            display: 'none',
          },
        }}
      >
        {collegeHeader.map(({ id, header_code }, index) => (
          <Button
            minW={28}
            variant={'ghost'}
            flexShrink={0}
            borderBottomWidth={'4px'}
            borderColor={index === tabIndex ? 'primaryColor' : 'transparent'}
            key={id + header_code}
            color={index === tabIndex ? 'gray.800' : 'gray.500'}
            fontWeight={index === tabIndex ? 700 : 500}
            borderRadius={0}
            onClick={() => {
              const element = document.getElementById(`${header_code}`);
              if (element) {
                element.scrollIntoView({ block: 'start' });
              }
              setTabIndex(index);
            }}
          >
            {headerTitle[header_code as keyof typeof headerTitle]}
          </Button>
        ))}
      </HStack>
      {!isAtRight && (
        <IconButton
          onClick={rightScroll}
          variant={'light'}
          icon={<ArrowRight width={12} />}
          aria-label="next"
          size={'xs'}
          zIndex={2}
          right={'0'}
        />
      )}
    </HStack>
  );
};
