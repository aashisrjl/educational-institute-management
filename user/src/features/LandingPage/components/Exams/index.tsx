import {
  Box,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { ExamButtons } from './ExamButtons';
import { useState } from 'react';
import { ExamList } from './ExamList';
import { ResultList } from './ResultList';
import { LandingExamType } from '@eduPlatform/enum';
import { colors } from '@eduPlatform/theme';

export const LandingExams = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selected, setSelected] = useState('');
  return (
    <>
      {!isOpen && (
        <ExamButtons
          selected={selected}
          onSelected={setSelected}
          onOpen={onOpen}
          rightPosition={0}
        />
      )}
      <Drawer
        isOpen={isOpen}
        placement="right"
        onClose={onClose}
        size={{ base: 'xs', md: 'sm' }}
      >
        <DrawerOverlay />
        <DrawerContent position={'relative'}>
          <DrawerCloseButton
            onClick={() => {
              setSelected('');
              onClose();
            }}
          />
          <DrawerHeader>
            <VStack alignItems={'start'} py={4}>
              <Text
                fontSize={'lg'}
                fontWeight={800}
                textTransform={'capitalize'}
              >
                {selected === LandingExamType.results ? '' : 'Upcoming'}{' '}
                {selected.replace('_', ' ')}
              </Text>
              <Text fontWeight={400} fontSize={'sm'} color={'gray.500'}>
                Please login in order to{' '}
                {selected === LandingExamType.results
                  ? 'view details'
                  : 'apply for an exam'}{' '}
                and proceed further.
              </Text>
            </VStack>
          </DrawerHeader>
          <Box>
            <ExamButtons
              selected={selected}
              onSelected={setSelected}
              rightPosition={{ base: 320, md: 448 }}
            />
          </Box>

          <DrawerBody
            css={{
              '&::-webkit-scrollbar': {
                width: '10px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: colors.gray[200],
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: colors.gray[400],
                borderRadius: '4px',
              },
            }}
          >
            {selected === LandingExamType.online_exam ? (
              <ExamList type="on" />
            ) : selected === LandingExamType.physical_exam ? (
              <ExamList type="ph" />
            ) : selected === LandingExamType.mock_exam ? (
              <ExamList type={LandingExamType.mock_exam} />
            ) : (
              <ResultList />
            )}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};
