import {
  CloseButton,
  Divider,
  Flex,
  HStack,
  VStack,
  Text,
  Spinner,
} from '@chakra-ui/react';
import { ArrowDown, Building } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { Materials } from '@eduPlatform/enum';
import { useLandingSearch } from '@eduPlatform/features/ELearning';
import { useLmsSearchQuery } from '../../hooks/query';
import { useState } from 'react';
import { useDebounce } from 'react-use';
import { generatePath, useNavigate } from 'react-router-dom';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ROUTES } from '@eduPlatform/routes/routes.constant';

const searchTypeOptions = Object.keys(Materials).map((key) => ({
  value: Materials[key as keyof typeof Materials],
  label: key
    // converting uppercase letter to lower case and adding space
    .replace(/[A-Z]/g, (match) => ' ' + match.toLowerCase())
    // converting first letter of string to uppercase
    .replace(/^.{0,1}/, (c) => c.toUpperCase()),
}));

export const SearchBar = () => {
  const { searchMethods } = useLandingSearch();
  const name = searchMethods.watch('name');
  const [searchState, setSearchState] = useState<{
    name?: string;
    entity_type?: string;
  }>({
    name: '',
    entity_type: '',
  });
  const entity_type = searchMethods.watch('entity_type');
  const { data: searchedMaterials, isLoading: loading } = useLmsSearchQuery(
    searchState.entity_type ?? '',
    searchState.name ?? '',
  );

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
        <HStack flex={'30%'} gap={2}>
          <Building />
          <FormControl
            inputControl="single_select"
            color={'gray.700'}
            fontWeight={600}
            control={searchMethods.control}
            variant={'unstyled'}
            name="entity_type"
            icon={<ArrowDown />}
            iconSize="12px"
            selectOption={searchTypeOptions}
            hasNoBorder={true}
          />
        </HStack>
        <Divider orientation="vertical" height={8} borderColor={'gray.300'} />
        <Flex flex={'70%'}>
          <FormControl
            name="name"
            control={searchMethods.control}
            placeholder={'Search...'}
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
          zIndex={1}
          top={16}
          position={'absolute'}
          maxHeight={'36dvh'}
          overflowY={'auto'}
          cursor={'pointer'}
        >
          {!isReady() || loading ? (
            <Spinner m={6} />
          ) : !searchedMaterials?.length ? (
            <VStack p={6}>
              <NotFound />
            </VStack>
          ) : (
            searchedMaterials?.map(({ name, id }) => (
              <HStack
                width={'100%'}
                p={4}
                borderBottomColor={'gray.300'}
                borderWidth={1}
                gap={4}
                key={id}
                onClick={() => {
                  navigate(
                    generatePath(
                      entity_type === Materials.admissionTest
                        ? ROUTES.PROTECTED.generateFullPath('ADMISSION_TEST')
                        : ROUTES.PROTECTED.generateFullPath('COURSE'),
                      {
                        entity_type: entity_type,
                        id: id,
                      },
                    ),
                  );
                }}
              >
                <Building />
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
