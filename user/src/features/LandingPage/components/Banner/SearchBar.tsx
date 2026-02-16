import {
  Avatar,
  Box,
  CloseButton,
  Divider,
  Flex,
  HStack,
  Spinner,
  Text,
  VStack,
} from '@chakra-ui/react';
import { ArrowDown, Building } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { Institutions } from '@eduPlatform/enum';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { generatePath, useNavigate } from 'react-router-dom';
import { useDebounce } from 'react-use';
import { useSearchInstitutions } from '../../hooks/query/useInstitution';
import { useLandingForm } from '../../hooks/useLandingForm';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useState } from 'react';
import { useViewCountInstitutions } from '@eduPlatform/features/InstitutionProfile';

const search_type_options = Object.keys(Institutions).map((key) => ({
  value: key,
  label: key.replace(/^.{0,1}/, (c) => c.toUpperCase()),
}));

export const SearchBar = () => {
  const { searchMethods } = useLandingForm();
  const [searchState, setSearchState] = useState<{
    name?: string;
    entity_type?: string;
  }>({
    name: '',
    entity_type: '',
  });
  const name = searchMethods.watch('name');
  const entity_type = searchMethods.watch('entity_type');
  const { data: searchedInstitutions, isLoading: loading } =
    useSearchInstitutions(
      searchState.entity_type ?? '',
      searchState.name ?? '',
    );

  const { mutateAsync: updateView } = useViewCountInstitutions();

  const navigate = useNavigate();
  const [isReady] = useDebounce(
    () => {
      setSearchState({
        name,
        entity_type,
      });
    },
    500,
    [name, entity_type],
  );

  const updateViewCount = async ({
    entity_type,
    slug,
  }: {
    entity_type: string;
    slug: string;
  }) => {
    await updateView({ entity_id: slug, entity_type });
    navigate(
      generatePath(
        entity_type === Institutions.college
          ? ROUTES.INSTITUTION.COLLEGE_PROFILE
          : entity_type === Institutions.university
            ? ROUTES.INSTITUTION.UNIVERSITY_PROFILE
            : ROUTES.INSTITUTION.SCHOOL_PROFILE,
        {
          entity_type: entity_type,
          slug: slug,
        },
      ),
    );
  };

  return (
    <VStack width={'100%'} position={'relative'} maxH={'100%'}>
      {!!name && (
        <CloseButton
          position={'absolute'}
          zIndex={10}
          right={0}
          height={'100%'}
          onClick={() => {
            searchMethods.resetField('name');
            setSearchState({
              entity_type,
              name: '',
            });
          }}
        />
      )}
      <HStack
        as={'form'}
        px={{ base: 2, md: 3, lg: 4, '2xl': 4 }}
        py={2}
        background={'gray.50'}
        borderRadius={'md'}
        width={'100%'}
        gap={{ base: 2, md: 3, lg: 4, '2xl': 4 }}
        zIndex={2}
      >
        <HStack flex={{ base: '40%', sm: '30%' }} gap={2}>
          <Box display={{ base: 'none', md: 'flex' }}>
            <Building />
          </Box>
          <FormControl
            inputControl="single_select"
            color={'gray.700'}
            fontWeight={600}
            control={searchMethods.control}
            variant={'unstyled'}
            name="entity_type"
            icon={<ArrowDown />}
            iconSize={'12px'}
            selectOption={search_type_options}
            hasNoBorder={true}
          />
        </HStack>
        <Divider orientation="vertical" height={8} borderColor={'gray.300'} />
        <Flex flex={{ base: '60%', sm: '70%' }}>
          <FormControl
            name="name"
            control={searchMethods.control}
            placeholder={'Search institutions...'}
            variant={'unstyled'}
            p={0}
            _placeholder={{
              color: 'gray.600',
              fontSize: 'md',
            }}
            inputControl="input"
          />
        </Flex>
      </HStack>
      {!!entity_type && !!name && (
        <VStack
          width={'100%'}
          gap={0}
          background={'gray.50'}
          zIndex={10}
          top={16}
          position={'absolute'}
          maxHeight={'36dvh'}
          overflowY={'auto'}
          cursor={'pointer'}
        >
          {!isReady() || loading ? (
            <Spinner m={6} />
          ) : !searchedInstitutions?.length ? (
            <VStack p={6}>
              <NotFound />
            </VStack>
          ) : (
            searchedInstitutions?.map(({ college_detail, name, id, slug }) => (
              <HStack
                width={'100%'}
                p={4}
                borderBottomColor={'gray.300'}
                borderWidth={1}
                gap={4}
                key={id}
                onClick={() =>
                  updateViewCount({ entity_type, slug: slug ?? '' })
                }
              >
                <Avatar
                  src={imagePath(college_detail?.logo)}
                  name={name}
                  size={'sm'}
                />
                <Text fontWeight={700} color={'gray.500'}>
                  {name}
                </Text>
              </HStack>
            ))
          )}
        </VStack>
      )}
    </VStack>
  );
};
