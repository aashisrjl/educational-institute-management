import { Search } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { useSearchExamForm } from '../hooks/form/useSearchExamForm';
import { Button, HStack, Text, VStack } from '@chakra-ui/react';
import { colors } from '@eduPlatform/theme';
import { useAddSearchParams } from '@eduPlatform/hooks/useAddSearchParams';

export const ExamSearch = ({ type }: { type?: string }) => {
  const { searchFormMethods } = useSearchExamForm();
  const { addSearchParams, deleteSearchParams } = useAddSearchParams();
  const onSearch = (data: { name: string }) => {
    if (searchFormMethods.watch('name')) {
      addSearchParams({
        name: data.name,
      });
    }
  };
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
      onSubmit={searchFormMethods.handleSubmit(onSearch)}
    >
      <VStack alignItems={'start'} gap={3} width={'100%'}>
        <Text fontSize={'lg'} fontWeight={500} color={'gray.700'}>
          Search by keywords
        </Text>
        <FormControl
          control={searchFormMethods.control}
          inputControl="input"
          placeholder={`Search ${type}`}
          leftElement={<Search />}
          name="name"
          hasBorder={true}
        />
      </VStack>

      <HStack justifyContent={'space-between'} gap={4} width={'100%'}>
        <Button
          variant={'outline'}
          flex={1}
          onClick={() => {
            searchFormMethods.reset({});
            deleteSearchParams('name');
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
