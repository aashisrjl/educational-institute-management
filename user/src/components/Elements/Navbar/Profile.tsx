import {
  Avatar,
  Box,
  Button,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  Text,
  useDisclosure,
} from '@chakra-ui/react';
import {
  AngleDown,
  AngleDownWhite,
  BookIcon,
  Setting,
} from '@eduPlatform/assets/svg';
import { useViewProfileQuery } from '@eduPlatform/features/UserProfile';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useNavigate } from 'react-router-dom';
import { LogoutButton } from './Logout';
import { ProfileIconProps } from './types';

export const ProfileIcon = ({ isDarkTheme, isVisible }: ProfileIconProps) => {
  const { data: userDetails } = useViewProfileQuery();
  const username = userDetails?.full_name ?? '';
  const { onClose, onOpen, isOpen } = useDisclosure();
  const navigate = useNavigate();
  return (
    <Menu matchWidth>
      <MenuButton
        as={Button}
        display={'flex'}
        gap={2}
        rightIcon={
          !isVisible || isDarkTheme ? (
            <AngleDownWhite width={10} />
          ) : (
            <AngleDown width={10} />
          )
        }
        variant={'ghost'}
        color={isDarkTheme ? 'white' : 'gray.600'}
        _active={{ background: 'transparent' }}
      >
        <Box display={'flex'} gap={2} alignItems={'center'}>
          <Avatar
            name={username}
            size={'sm'}
            src={imagePath(userDetails?.profile_picture ?? '')}
          />
          <Text
            fontSize={'13px'}
            letterSpacing={'0.5px'}
            color={!isVisible || isDarkTheme ? 'white' : 'gray.700'}
            display={['none', 'none', 'flex']}
          >
            {username}
          </Text>
        </Box>
      </MenuButton>
      <MenuList
        minWidth={{ base: '190px', md: 'unset' }}
        fontSize={'sm'}
        position={'relative'}
        left={['-105px', '-120px', '0px']}
      >
        <MenuItem
          fontWeight={600}
          icon={
            <Avatar
              name={username}
              src={imagePath(userDetails?.profile_picture ?? '')}
              size={'xs'}
            />
          }
          onClick={() => navigate(ROUTES.PROTECTED.generateFullPath('PROFILE'))}
          display={['none', 'none', 'flex']}
        >
          User Profile
        </MenuItem>
        {/* Duplicated MenuItem for different text content for different screen size
        
        */}
        <MenuItem
          fontWeight={600}
          icon={
            <Avatar
              name={username}
              src={imagePath(userDetails?.profile_picture ?? '')}
              size={'xs'}
            />
          }
          onClick={() => navigate(ROUTES.PROTECTED.generateFullPath('PROFILE'))}
          display={['flex', 'flex', 'none']}
        >
          {username}
        </MenuItem>
        <MenuItem
          fontWeight={600}
          icon={<Setting width={'24px'} />}
          onClick={() =>
            navigate(ROUTES.PROTECTED.generateFullPath('CHANGEPASSWORD'))
          }
        >
          Change Password
        </MenuItem>
        <MenuItem
          fontWeight={600}
          icon={<BookIcon width={'24px'} height="24px" color="black" />}
          onClick={() =>
            navigate(ROUTES.PROTECTED.generateFullPath('E_LEARNING'))
          }
        >
          E-Learning
        </MenuItem>
        <MenuDivider />
        <MenuItem fontWeight={600} onClick={onOpen}>
          <LogoutButton onClose={onClose} onOpen={onOpen} isOpen={isOpen} />
        </MenuItem>
      </MenuList>
    </Menu>
  );
};
