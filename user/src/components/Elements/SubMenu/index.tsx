import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  VStack,
  useBreakpointValue,
} from '@chakra-ui/react';
import { SubMenuItem } from './SubMenuItem';
import { SubMenuProps } from './type';

export const SubMenu = ({ tabs, menuData, onchangeFunction }: SubMenuProps) => {
  const width =
    useBreakpointValue({
      base: '100%',
      sm: '400px',
      md: '510px',
      lg: '790px',
      xl: '1040px',
      '2xl': '100%',
    }) || '0';

  return (
    <VStack gap={6} alignItems={'center'} maxW={'100%'} width={'100%'}>
      <Tabs
        onChange={(index) => onchangeFunction(index)}
        display={'flex'}
        width={'100%'}
        flexDirection={'column'}
      >
        <TabList
          display={'flex'}
          justifyContent={'center'}
          border={0}
          maxW={'100%'}
        >
          {tabs.map((tab) => (
            <Tab key={tab} maxW={'100%'} fontSize={'md'} fontWeight={800}>
              {tab}
            </Tab>
          ))}
        </TabList>
        <TabPanels display={'flex'} width={'100%'}>
          {tabs.map((_, index) => (
            <TabPanel
              key={index}
              display={'flex'}
              width={'100%'}
              px={0}
              justifyContent={'center'}
            >
              <SubMenuItem
                menuData={menuData}
                width={width}
                scrollable={true}
                background={'secondary.50'}
                color={'gray.500'}
              />
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </VStack>
  );
};
