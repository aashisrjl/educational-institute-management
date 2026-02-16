import { Button, HStack } from '@chakra-ui/react';
import { useState } from 'react';

const headerTitle = {
  details: 'About',
  books: 'Books',
  notes: 'Notes',
  audio_video: 'Audio and video',
  live_classes: 'Live Classes',
  question_set_solution: 'Question and Solution',
  exam_pattern: 'Syllabus',
  explore: 'Explore',
};

export const ELearningTabs = ({ header }: { header: string[] }) => {
  const [tabIndex, setTabIndex] = useState(0);
  return (
    <HStack py={2} width={'100%'}>
      <HStack
        justifyContent={header.length > 4 ? 'space-between' : 'unset'}
        borderBottomWidth={'1px'}
        borderColor={'gray.100'}
        overflowX={'auto'}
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
        {header.map((title, index) => (
          <Button
            minW={28}
            variant={'ghost'}
            flexShrink={0}
            borderBottomWidth={'4px'}
            borderColor={index === tabIndex ? 'primaryColor' : 'transparent'}
            key={index + title}
            color={index === tabIndex ? 'gray.800' : 'gray.500'}
            fontWeight={index === tabIndex ? 700 : 500}
            borderRadius={0}
            onClick={() => {
              const element = document.getElementById(`${title}`);
              if (element) {
                element.scrollIntoView({ block: 'start' });
              }
              setTabIndex(index);
            }}
          >
            {headerTitle[title as keyof typeof headerTitle]}
          </Button>
        ))}
      </HStack>
    </HStack>
  );
};
