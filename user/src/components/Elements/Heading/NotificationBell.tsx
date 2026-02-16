import {
  Box,
  Flex,
  IconButton,
  Menu,
  MenuButton,
  MenuGroup,
  MenuList,
  Portal,
  Text,
  useDisclosure,
} from '@chakra-ui/react';
import { BellIcon } from '@eduPlatform/assets/svg';
import {
  NOTIFICATION_ENDPOINT,
  useGetNotificationList,
} from '@eduPlatform/features/Notification';
import { formatTimeAgo } from '@eduPlatform/utility/timeAgo';
import { useQueryClient } from '@tanstack/react-query';

export function NotificationBell({ count }: { count: number }) {
  const queryClient = useQueryClient();
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { data } = useGetNotificationList({ isOpen });
  return (
    <Box position={'relative'} display={'flex'} maxW={'100%'}>
      {count > 0 && (
        <Box
          as={'sup'}
          display={'flex'}
          color={'white'}
          position={'absolute'}
          top={'0px'}
          left={'26px'}
          fontSize={'0.7rem'}
          fontWeight={'bold'}
          bgColor={'#E37125'}
          rounded={'full'}
          zIndex={9999}
          p={2}
        >
          {count > 9 ? '9+' : count}
        </Box>
      )}
      <Menu
        onOpen={() => {
          onOpen();
        }}
        onClose={() => {
          onClose();
          queryClient.invalidateQueries({
            queryKey: [NOTIFICATION_ENDPOINT.NOTIFICATION_COUNT],
          });
          queryClient.invalidateQueries({
            queryKey: [NOTIFICATION_ENDPOINT.NOTIFICATION_LIST],
          });
        }}
      >
        <MenuButton
          as={IconButton}
          aria-label="Options"
          icon={<BellIcon color="#4A5568" />}
          bg={'white'}
          borderRadius={'full'}
          _hover={{
            bg: 'white',
          }}
        />
        <Portal>
          <MenuList
            maxH={'80dvh'}
            overflowY={'auto'}
            css={{
              '&::-webkit-scrollbar': {
                width: '4px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#EDF2F7',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#A0AEC0',
                borderRadius: '4px',
              },
              '&::-webkit-scrollbar-thumb:hover': {
                backgroundColor: '#A0AEC0',
              },
            }}
            zIndex={40}
            w={{ base: '270px', sm: '340px' }}
            position={'relative'}
            left={0}
          >
            <MenuGroup title="Notifications">
              {!data?.length ? (
                <Flex
                  justifyContent={'center'}
                  fontSize={{ base: 'sm', sm: 'md' }}
                >
                  No Notification...
                </Flex>
              ) : (
                data?.map((item) => (
                  <Box
                    as={Flex}
                    key={item.notification_id}
                    justifyContent={'space-between'}
                    shadow={'md'}
                    margin={4}
                    p={2}
                    gap={3}
                  >
                    <Flex flexDirection={'column'}>
                      <Text
                        fontSize={{ base: 'sm', sm: 'medium' }}
                        fontWeight={500}
                        wordBreak={'break-word'}
                        whiteSpace={'wrap'}
                      >
                        {item.title}
                      </Text>
                      <Text
                        fontSize={{ base: 'xs', sm: 'sm' }}
                        wordBreak={'break-word'}
                        whiteSpace={'wrap'}
                      >
                        {item.description}
                      </Text>
                    </Flex>
                    <Text fontSize={'smaller'} color={'gray'}>
                      {formatTimeAgo(item.created_at)}
                    </Text>
                  </Box>
                ))
              )}
            </MenuGroup>
          </MenuList>
        </Portal>
      </Menu>
    </Box>
  );
}
