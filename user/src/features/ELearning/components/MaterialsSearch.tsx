import { Button, HStack, Text, VStack } from '@chakra-ui/react';
import { Search } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { useAddSearchParams } from '@eduPlatform/hooks/useAddSearchParams';
import { colors } from '@eduPlatform/theme';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useSearchMaterialsForm } from '../hooks/form/useSearchInstitution';
import { useAllMaterialQuery } from '../hooks/query/useMaterialsQuery';
import { MaterialsSearchType } from '../types';
import { formatMaterialOption } from '../utils/formatMaterialOption';
import { useState } from 'react';
import { selectOptionType } from '@eduPlatform/components/Elements/Form/types';

export const MaterialsSearch = ({ entity_type }: { entity_type: string }) => {
  const { searchFormMethods } = useSearchMaterialsForm();
  const { addSearchParams } = useAddSearchParams();
  const searchInstitution = (data: MaterialsSearchType) => {
    addSearchParams(data);
  };
  const location = useLocation();
  const [, setSearchParams] = useSearchParams();

  const { data: materialsList } = useAllMaterialQuery(
    searchFormMethods.watch('entity_type'),
  );

  const formatOption = materialsList?.map((option) => {
    return { value: `${option?.id}`, label: option?.name };
  });

  const [selectedOption, setSelectedOption] = useState<selectOptionType[]>([]);

  return (
    <VStack
      boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor} `}
      px={6}
      py={4}
      alignItems={'start'}
      gap={6}
      as={'form'}
      borderRadius={'24px'}
      width={{ base: '100%', xl: '35%' }}
      onSubmit={searchFormMethods.handleSubmit(searchInstitution)}
    >
      <VStack alignItems={'start'} gap={3} width={'100%'}>
        <Text fontSize={'lg'} fontWeight={500} color={'gray.700'}>
          Search by keywords
        </Text>
        <FormControl
          control={searchFormMethods.control}
          inputControl="input"
          placeholder={`Search ${entity_type}`}
          leftElement={<Search />}
          name="name"
          hasBorder={true}
        />
      </VStack>
      <VStack alignItems={'start'} width={'100%'} gap={5}>
        <FormControl
          control={searchFormMethods.control}
          inputControl="single_select"
          name="entity_type"
          label="Entity type"
          hasBorder
          selectOption={formatMaterialOption()}
          isSearchable
        />
        <FormControl
          control={searchFormMethods.control}
          inputControl="multi_select"
          name="entity_id"
          label="Course or Admission Test"
          hasBorder
          placeholder="Admission Test"
          selectOption={formatOption ?? []}
          selectedOptions={selectedOption}
          setSelectedOptions={setSelectedOption}
        />
      </VStack>
      <HStack justifyContent={'space-between'} gap={4} width={'100%'}>
        <Button
          variant={'outline'}
          flex={1}
          onClick={() => {
            searchFormMethods.reset({});
            setSelectedOption([]);
            setSearchParams({}, { state: location.state });
          }}
        >
          Clear All
        </Button>
        <Button flex={1} type="submit">
          Apply
        </Button>
      </HStack>
    </VStack>
  );
};
