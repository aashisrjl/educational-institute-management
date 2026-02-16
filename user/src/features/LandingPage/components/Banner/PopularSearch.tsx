import { useEffect, useRef, useState } from 'react';
import { useInstitutionList } from '../../hooks/query/useInstitution';
import { useCheckOverflow } from '@eduPlatform/hooks/useCheckOverflow';
import { Institutions } from '@eduPlatform/enum';
import { SearchForm } from '../../types';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { generatePath, useLocation, useNavigate } from 'react-router-dom';
import { useViewCountInstitutions } from '@eduPlatform/features/InstitutionProfile';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { scrollHorizontally } from '@eduPlatform/utility/scrollFunction';
import { Button, Flex, IconButton, Spinner } from '@chakra-ui/react';
import { ArrowLeft, ArrowRight } from '@eduPlatform/assets/svg';

export const PopularSearch = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isAtLeft, setAtLeft] = useState(true);
  const [isAtRight, setAtRight] = useState(false);
  const checkOverflow = useCheckOverflow({ scrollRef, setAtLeft, setAtRight });
  const search = useLocation().search;
  const { entity_type } = parseQueryString(search) ?? ('' as SearchForm);
  const { data: institution_list, isLoading } = useInstitutionList({
    type: entity_type ?? Institutions.college,
    isFeatured: true,
  });
  const navigate = useNavigate();
  const { mutateAsync: updateView } = useViewCountInstitutions();

  const updateViewCount = async ({
    entity_type,
    slug,
  }: {
    entity_type: string;
    slug: string;
  }) => {
    await updateView({ entity_id: slug, entity_type });
    navigate(
      generatePath(ROUTES.INSTITUTION.COLLEGE_PROFILE, {
        entity_type: Institutions.college,
        slug: slug,
      }),
    );
  };

  const leftScroll = () => {
    scrollHorizontally({
      direction: 'left',
      scrollRef,
      setAtLeft,
      setAtRight,
    });
  };

  const rightScroll = () => {
    scrollHorizontally({
      direction: 'right',
      scrollRef,
      setAtLeft,
      setAtRight,
    });
  };

  useEffect(() => {
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => {
      window.removeEventListener('resize', checkOverflow);
    };
  }, [institution_list]);
  return (
    <Flex
      display={'flex'}
      width={{ base: '100%', xl: '70%' }}
      justifyContent={'center'}
      gap={2}
    >
      {!isAtLeft && (
        <IconButton
          onClick={leftScroll}
          variant={'light'}
          icon={<ArrowLeft width={12} />}
          aria-label="next"
          size={'sm'}
          zIndex={2}
          rounded={'full'}
          color={'gray.800'}
        />
      )}
      <Flex
        fontWeight={500}
        overflowX={'scroll'}
        ref={scrollRef}
        gap={4}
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
        <Button
          variant={'rounded_secondary'}
          flexShrink={0}
          size={{ base: 'xs', sm: 'sm' }}
        >
          Popular Search :
        </Button>
        {isLoading ? (
          <Spinner color="white" size={'lg'} />
        ) : (
          !!institution_list?.length &&
          institution_list?.map(({ name, id, slug }) => (
            <Button
              key={id}
              variant={'rounded_white'}
              size={{ base: 'xs', sm: 'sm' }}
              flexShrink={0}
              onClick={() =>
                updateViewCount({
                  entity_type: Institutions.college,
                  slug: slug,
                })
              }
            >
              {name}
            </Button>
          ))
        )}
      </Flex>
      {!isAtRight && (
        <IconButton
          onClick={rightScroll}
          variant={'light'}
          icon={<ArrowRight width={12} />}
          aria-label="next"
          size={'sm'}
          zIndex={2}
          rounded={'full'}
        />
      )}
    </Flex>
  );
};
