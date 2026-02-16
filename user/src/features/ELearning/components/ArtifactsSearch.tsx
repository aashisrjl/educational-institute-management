import { CloseButton, Flex } from '@chakra-ui/react';
import { Search } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { useAddSearchParams } from '@eduPlatform/hooks/useAddSearchParams';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useDebounce, useLocation } from 'react-use';
import { useSearchMaterialsForm } from '../hooks/form/useSearchInstitution';
import { MaterialsSearchType } from '../types';

export const ArtifactsSearch = ({ type }: { type?: string }) => {
  const { searchFormMethods } = useSearchMaterialsForm();
  const { addSearchParams, deleteSearchParams } = useAddSearchParams();
  const search = useLocation().search;
  const params = parseQueryString(search) as MaterialsSearchType;
  const [,] = useDebounce(
    () => {
      if (searchFormMethods.watch('name')) {
        addSearchParams({
          name: searchFormMethods.watch('name'),
        });
      } else {
        searchFormMethods.reset({
          name: '',
        });
        deleteSearchParams('name');
      }
    },
    500,
    [searchFormMethods.watch('name')],
  );
  return (
    <Flex width={'30%'} as={'form'}>
      <FormControl
        control={searchFormMethods.control}
        inputControl="input"
        placeholder={`Search ${type}`}
        leftElement={<Search />}
        name="name"
        hasBorder={true}
        rightElement={
          !!params?.name && (
            <CloseButton
              position={'absolute'}
              zIndex={10}
              right={0}
              height={'100%'}
              onClick={() => {
                searchFormMethods.reset({
                  name: '',
                });
                deleteSearchParams('name');
              }}
            />
          )
        }
      />
    </Flex>
  );
};
