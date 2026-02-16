import {
  Flex,
  Tab,
  TabIndicator,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  VStack,
} from '@chakra-ui/react';
import { ArrowLeftRounded, ArrowRightRounded } from '@eduPlatform/assets/svg';
import { SliderButton } from '@eduPlatform/components/Elements/Button/SliderButton';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';
import { DynamicTable } from '@eduPlatform/components/Elements/Table';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import {
  useSyllabusDetail,
  useSyllabusList,
} from '../hooks/query/useCourseList';
import { InstitutionParamsType } from '../types';

export const CourseSyllabus = () => {
  const params = useParams<InstitutionParamsType>();
  const { data: syllabusDetail, isLoading } = useSyllabusDetail(
    params?.slug ?? '',
  );
  const semesters = Array.from(
    { length: syllabusDetail?.total_level_count ?? 0 },
    (_, index: number) => index + 1,
  );
  const [tabIndex, setTabIndex] = useState(0);
  const { data: syllabusData } = useSyllabusList(
    syllabusDetail?.id ?? 0,
    tabIndex + 1,
    !isLoading,
  );
  return (
    <VStack py={{ base: 8, lg: 20 }} gap={4} width={'100%'}>
      <SectionHeading
        title="Unveiling the Roadmap to Business Proficiency."
        subtitle="Discover the Best Colleges, Universities, and Schools for Your Future Success"
        badge="SYLLABUS"
      />
      <Tabs
        width={'100%'}
        variant="unstyled"
        onChange={(index) => setTabIndex(index)}
        display={'flex'}
        flexDirection={'column'}
        gap={4}
      >
        <TabList justifyContent={'center'} position={'relative'}>
          <SliderButton
            ariaLabel={'Slide to previous'}
            className={'swipper-arrow-left'}
            left={0}
            zIndex={1}
            icon={<ArrowLeftRounded />}
          />
          <Flex maxWidth={{ base: '80%', lg: '40dvw' }}>
            <Swiper
              modules={[Navigation]}
              spaceBetween={16}
              navigation={{
                nextEl: '.swipper-arrow-right',
                prevEl: '.swipper-arrow-left',
              }}
              breakpoints={{
                '375': {
                  slidesPerView: 2,
                  slidesPerGroup: 3,
                },
                '400': {
                  slidesPerView: 3,
                  slidesPerGroup: 3,
                },
                '640': {
                  slidesPerView: 4,
                  slidesPerGroup: 4,
                },
              }}
            >
              {semesters.map((semester, index) => (
                <SwiperSlide key={semester} style={{ width: '100px' }}>
                  <Tab
                    key={semester}
                    _selected={{ fontWeight: 800, color: 'gray.700' }}
                    color={'gray.500'}
                    fontWeight={500}
                    textTransform={'capitalize'}
                  >
                    {syllabusDetail?.type} {semester}
                  </Tab>
                  <TabIndicator
                    mt="-1.5px"
                    height="2px"
                    bg={index === tabIndex ? 'primary.500' : 'transparent'}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </Flex>
          <SliderButton
            ariaLabel={'Slide to Next'}
            className={'swipper-arrow-right'}
            right={0}
            zIndex={1}
            icon={<ArrowRightRounded />}
          />
        </TabList>
        <TabPanels>
          {semesters?.map((semester) => (
            <TabPanel key={semester}>
              <DynamicTable
                data={syllabusData ?? []}
                columns={['S.N.', 'Course Name', 'Code', 'Credit Hours']}
              />
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </VStack>
  );
};
