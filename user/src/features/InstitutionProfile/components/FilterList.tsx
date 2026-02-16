import {
  Button,
  Collapse,
  HStack,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { ArrowDown, Arrowup } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { useFormatList } from '@eduPlatform/hooks';
import React, { useEffect, useState } from 'react';
import { Control, FieldPath, useForm } from 'react-hook-form';
import { FieldNameType, FilterType, SearchCollegeType } from '../types';
import { searchFilters } from '../utils';

type FilterListProps = {
  hasSearch: boolean;
  searchKey: string;
  filterList: FilterType[];
  label: string;
  queryKey: FieldPath<SearchCollegeType>;
  checkBoxData: { label: string; value: string; sub?: string };
  control: Control<SearchCollegeType, unknown>;
};

export const FilterList = React.memo(
  ({
    hasSearch,
    searchKey,
    filterList,
    label,
    checkBoxData,
    queryKey,
    control,
  }: FilterListProps) => {
    const { control: searchControl, watch } = useForm({
      defaultValues: { [searchKey]: '' },
    });
    const { isOpen, onToggle } = useDisclosure({ defaultIsOpen: true });
    const formattedList = useFormatList(filterList ?? [], {
      valueKey: checkBoxData.value,
      labelKey: checkBoxData.label,
      countKey: 'count',
      subValueKey: checkBoxData.sub,
    });

    const [data, setData] = useState(formattedList);

    useEffect(() => {
      if (hasSearch) {
        setData(
          searchFilters(
            filterList ?? [],
            { ...checkBoxData },
            watch(searchKey) ?? '',
          ),
        );
      }
    }, [watch(searchKey)]);

    return (
      <VStack w="100%" fontSize="sm" borderBottomWidth={1} pb={4}>
        <Button
          w="100%"
          variant="ghost"
          color="gray.700"
          onClick={onToggle}
          fontSize="md"
          p={0}
          justifyContent="space-between"
        >
          <Text fontWeight="bold">{label}</Text>
          {isOpen ? <ArrowDown /> : <Arrowup width={20} />}
        </Button>
        <Collapse
          in={isOpen}
          style={{
            display: 'flex',
            width: '100%',
          }}
        >
          <VStack
            maxHeight={'220px'}
            overflowY={'auto'}
            pr={3}
            gap={4}
            w={'100%'}
            css={{
              '&::-webkit-scrollbar': {
                width: '4px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#EDF2F7',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#A0AEC0',
                borderRadius: '4px',
              },
              '&::-webkit-scrollbar-thumb:hover': {
                backgroundColor: '#A0AEC0',
              },
            }}
          >
            {hasSearch && (
              <FormControl
                inputControl="input"
                hasBorder
                control={searchControl}
                name={searchKey}
                rounded={'none'}
                placeholder={`Search ${label}`}
                value={''}
              />
            )}
            <VStack width={'100%'}>
              {data?.map(({ label, value, count }) => (
                <HStack key={label + value + count} width={'100%'}>
                  <FormControl
                    inputControl="check_box"
                    width={'100%'}
                    control={control}
                    name={`${queryKey}.${value}` as FieldNameType}
                    borderColor={'gray.400'}
                    checkBoxLabel={label}
                    size={'md'}
                  />
                  <Text>{count}</Text>
                </HStack>
              ))}
            </VStack>
          </VStack>
        </Collapse>
      </VStack>
    );
  },
);
