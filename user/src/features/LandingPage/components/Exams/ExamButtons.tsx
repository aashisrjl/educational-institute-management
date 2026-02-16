import {
  Divider,
  Flex,
  HStack,
  IconButton,
  ResponsiveValue,
  Tooltip,
  VStack,
} from '@chakra-ui/react';
import {
  HomeWifi,
  LandingBook,
  LandingNote,
  LandingResults,
} from '@eduPlatform/assets/svg';
import { LandingExamType } from '@eduPlatform/enum';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { generateSearchParams } from '@eduPlatform/utility/generateSearchParams';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const buttons = [
  { icon: <LandingNote width={22} />, title: LandingExamType.online_exam },
  { icon: <LandingBook width={22} />, title: LandingExamType.physical_exam },
  { icon: <HomeWifi width={22} />, title: LandingExamType.mock_exam },
  { icon: <LandingResults width={22} />, title: LandingExamType.results },
];
export const ExamButtons = ({
  selected,
  onSelected,
  onOpen,
  leftPosition,
  rightPosition,
}: {
  selected: string;
  onSelected: React.Dispatch<React.SetStateAction<string>>;
  onOpen?: () => void;
  rightPosition?: ResponsiveValue<number>;
  leftPosition?: number;
}) => {
  const navigate = useNavigate();
  const { data: isAuthenticated } = useIsAuthentication();

  const onClick = (title: string) => {
    if (isAuthenticated) {
      navigate(
        {
          pathname: ROUTES.PROTECTED.generateFullPath('PROFILE'),
          search: generateSearchParams({
            tab: title.toUpperCase(),
          }),
        },
        { state: title },
      );
    } else {
      onSelected(title);
      onOpen && onOpen();
    }
  };
  return (
    <VStack
      position={'fixed'}
      zIndex={12}
      bottom={5}
      right={rightPosition ?? 'unset'}
      left={leftPosition ?? 'unset'}
      background={'error.500'}
      py={4}
      px={2}
      borderLeftRadius={'8px'}
    >
      {buttons?.map(({ icon, title }) => (
        <React.Fragment key={title}>
          <HStack>
            <Flex
              height={3}
              position={'absolute'}
              left={0}
              display={selected === title ? 'flex' : 'none'}
            >
              <Divider
                orientation="vertical"
                borderWidth={2}
                borderColor={'white'}
                opacity={1}
              />
            </Flex>
            <Tooltip
              bg={'error.400'}
              label={title.replace('_', ' ')}
              hasArrow
              placement="left"
              px={4}
              py={3}
              textTransform={'capitalize'}
            >
              <IconButton
                minWidth={{ base: 3, sm: 5 }}
                aria-label={title}
                variant={'ghost'}
                rounded={'none'}
                onClick={() => onClick(title)}
              >
                {icon}
              </IconButton>
            </Tooltip>
          </HStack>
          <Flex width={{ base: 7, sm: 8 }}>
            <Divider borderColor={'white'} />
          </Flex>
        </React.Fragment>
      ))}
    </VStack>
  );
};
