import { Button, Flex } from '@chakra-ui/react';
import { ArrowRightRounded } from '@eduPlatform/assets/svg';
import { useState } from 'react';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { SubMenuItemProps } from './type';

import 'swiper/css/navigation';
import 'swiper/swiper-bundle.css';

export const SubMenuItem = ({
  menuData,
  width,
  background,
  color,
}: SubMenuItemProps) => {
  const [activeData, setActiveData] = useState('all');

  return (
    <Flex width={width} justifyContent={'start'} p={0} position={'relative'}>
      <Swiper
        spaceBetween={16}
        modules={[Navigation]}
        navigation={{
          nextEl: '.swipper-arrow-right',
          prevEl: '.swipper-arrow-left',
        }}
        slidesPerView="auto"
        slidesPerGroup={3}
      >
        <Button
          aria-label="Slide to previous"
          className="swipper-arrow-left"
          top={0}
          p={0}
          zIndex={1}
          position={'absolute'}
          left={0}
          variant={'transparentButton'}
          color={'primary.500'}
          fontSize={'30px'}
          fontWeight={'bold'}
          transform={'rotate(180deg)'}
          _disabled={{
            display: 'none',
          }}
        >
          <ArrowRightRounded />
        </Button>

        <SwiperSlide style={{ width: 'auto' }}>
          <Button
            background={activeData === 'all' ? 'secondaryColor' : background}
            _hover={{ background: 'secondary.500', color: 'white' }}
            color={activeData === 'all' ? 'white' : color}
            onClick={() => setActiveData('all')}
            p={2}
          >
            All
          </Button>
        </SwiperSlide>
        {menuData?.map((data, index) => (
          <SwiperSlide key={index} style={{ width: 'auto' }}>
            <Button
              p={4}
              background={activeData === data ? 'secondaryColor' : background}
              _hover={{ background: 'secondary.500', color: 'white' }}
              color={activeData === data ? 'white' : color}
              onClick={() => setActiveData(data)}
            >
              {data}
            </Button>
          </SwiperSlide>
        ))}
        <Button
          aria-label="Slide to previous"
          className="swipper-arrow-right"
          top={0}
          p={0}
          right={0}
          zIndex={1}
          position={'absolute'}
          variant={'transparentButton'}
          color={'primary.500'}
          fontSize={'30px'}
          fontWeight={'bold'}
          _disabled={{
            display: 'none',
          }}
        >
          <ArrowRightRounded />
        </Button>
      </Swiper>
    </Flex>
  );
};
