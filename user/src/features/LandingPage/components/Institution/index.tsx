import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  VStack,
} from '@chakra-ui/react';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';
import { Institutions } from '@eduPlatform/enum';
import { useAddSearchParams } from '@eduPlatform/hooks/useAddSearchParams';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { InstitutionList } from './InstitutionList';

const tabs = {
  0: Institutions.college,
  1: Institutions.university,
  2: Institutions.school,
};

type SearchParamsType = {
  featured: keyof typeof tabs;
  nonFeatured: keyof typeof tabs;
};
export const Institution = ({
  heading,
  isFeatured,
  width,
  totalCount,
}: {
  heading: { badge: string; title: string; subtitle: string };
  width: string | number | object;
  isFeatured: boolean;
  totalCount: number;
}) => {
  const [currentTab, setCurrentTab] = useState<string>(tabs[0]);
  const { addSearchParams } = useAddSearchParams();
  const search = useLocation().search;
  const searchData = parseQueryString(search) ?? ({} as SearchParamsType);
  const { featured, nonFeatured } = searchData;
  return (
    <VStack
      px={{ base: 10, sm: 18, md: 32, lg: 28, xl: 32, '2xl': 56 }}
      width={'100%'}
      py={'90px'}
      gap={9}
    >
      <SectionHeading
        badge={heading.badge}
        title={heading.title}
        subtitle={heading.subtitle}
      />
      <VStack gap={6} alignItems={'center'} maxW={'100%'} width={'100%'}>
        <Tabs
          index={isFeatured ? Number(featured ?? 0) : Number(nonFeatured ?? 0)}
          onChange={(index) => {
            addSearchParams(
              isFeatured
                ? {
                    featured: index,
                    nonFeatured: nonFeatured,
                  }
                : {
                    featured: featured,
                    nonFeatured: index,
                  },
            );
            setCurrentTab(tabs[index as keyof typeof tabs]);
          }}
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
            {Object.values(tabs).map((value) => (
              <Tab
                maxW={'100%'}
                fontSize={'md'}
                fontWeight={800}
                _selected={{ borderColor: 'primaryColor' }}
                textTransform={'capitalize'}
                key={value}
              >
                {value}
              </Tab>
            ))}
          </TabList>
          <TabPanels display={'flex'} width={'100%'}>
            {Object.keys(tabs).map((key) => (
              <TabPanel
                key={key}
                display={'flex'}
                width={'100%'}
                px={0}
                justifyContent={'center'}
              >
                <InstitutionList
                  cardWidth={width}
                  totalCount={totalCount}
                  props={{
                    gap: isFeatured ? { base: 2, md: 3, xl: 10 } : { md: 4 },
                    flexWrap: 'wrap',
                  }}
                  isFeatured={isFeatured}
                  type={
                    (isFeatured
                      ? tabs[featured as keyof typeof tabs]
                      : tabs[nonFeatured as keyof typeof tabs]) ?? currentTab
                  }
                />
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </VStack>
    </VStack>
  );
};
