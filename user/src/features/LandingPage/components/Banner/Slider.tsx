import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/swiper-bundle.css';
import 'swiper/css/effect-fade';
import '../../styles/style.css';

import { Box, Image } from '@chakra-ui/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

export const Imagecarousel = () => {
  const images = [
    'slider/banner1.webp',
    'slider/banner2.webp',
    'slider/banner3.webp',
    'slider/banner4.webp',
  ];
  return (
    <Box
      display={'flex'}
      maxW={'100%'}
      width={'100%'}
      height={{ base: '60dvh', sm: '70dvh', md: '85dvh', lg: '100dvh' }}
      position={'relative'}
    >
      <Swiper
        pagination={{ clickable: true }}
        modules={[Pagination, EffectFade, Autoplay]}
        effect="fade"
        speed={2000}
        fadeEffect={{ crossFade: true }}
        autoplay={{
          delay: 3000,
        }}
        observer={true}
        observeParents={true}
      >
        {images.map((image) => (
          <SwiperSlide key={image}>
            <Image
              background={'grey'}
              src={image}
              objectFit={'cover'}
              height={'100%'}
              width={'100%'}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};
