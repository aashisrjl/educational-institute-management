import {
  Avatar,
  Button,
  Flex,
  HStack,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
  useDisclosure,
} from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { selectOptionType } from '@eduPlatform/components/Elements/Form/types';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useForm } from 'react-hook-form';
import { useInsitutionCompare } from '../hooks';
import { ComparisionBadge } from './ComparisionBadge';
import { useGetAllColleges } from '../hooks/query/useInstitutionList';
import { ComparsionTable } from './ComparisionTable';

type CollegeForm = {
  college: number;
};

export const InstitutionCompare = ({
  name,
  logo,
  id,
}: {
  name: string;
  logo?: string;
  id: number;
}) => {
  const { onOpen, onClose, isOpen } = useDisclosure();
  const compareCollegeMethods = useForm<CollegeForm>();
  const { data: collegeData } = useGetAllColleges(!isOpen);
  const collegeList =
    collegeData?.map((college) => {
      return { value: college?.id, label: college?.name };
    }) ?? ([] as selectOptionType[]);
  const collegeTwo = compareCollegeMethods.watch('college');
  const { data: collegeCompare, isLoading } = useInsitutionCompare(
    collegeTwo ?? 0,
    id,
    !!collegeTwo,
  );

  const compareComplete = () => {
    compareCollegeMethods.reset({});
    onClose();
  };

  return (
    <>
      <ModalComponent
        buttonProps={{
          variant: 'outline',
          px: 6,
        }}
        buttonText="Compare"
        displayAlwaysText={true}
        modalProps={{ size: { base: 'xs', sm: 'md', md: 'xl', lg: '3xl' } }}
        onClose={onClose}
        onOpen={onOpen}
        isOpen={isOpen}
        hasCrossButton={false}
        hasFooter={false}
      >
        <VStack gap={4} width={'100%'} py={10}>
          <Text
            textAlign={'center'}
            fontSize={{ base: 'xl', lg: '24px' }}
            fontWeight={800}
          >
            Educational institute Compare
          </Text>
          <VStack width={'100%'} gap={4}>
            <HStack
              width={'100%'}
              gap={0}
              background={'gray.100'}
              rounded={'md'}
              flexDirection={{ base: 'column', md: 'row' }}
              alignItems={{ base: 'start', md: 'center' }}
            >
              <HStack
                flex={'50%'}
                px={{ base: 2, md: 5 }}
                py={3}
                overflowX={'hidden'}
              >
                <Avatar src={imagePath(logo ?? '')} size={'xs'} />
                <Text fontWeight={500}>{name}</Text>
              </HStack>
              <HStack flex={'50%'} width={'100%'} height={'100%'} px={2} py={2}>
                <FormControl
                  name="college"
                  inputControl={'single_select'}
                  control={compareCollegeMethods.control}
                  placeholder={'Search colleges'}
                  selectOption={collegeList as selectOptionType[]}
                  isSearchable
                />
              </HStack>
            </HStack>

            {isLoading ? (
              <Spinner />
            ) : collegeCompare ? (
              <>
                <VStack width={'100%'} alignItems={'start'}>
                  <Text fontWeight={500}>Ranking Comparison</Text>
                  <HStack
                    width={'100%'}
                    gap={0}
                    background={'gray.50'}
                    rounded={'md'}
                    flexDirection={{ base: 'column', md: 'row' }}
                    alignItems={{ base: 'start', md: 'center' }}
                  >
                    {collegeCompare?.map(({ college }) => (
                      <Text
                        fontWeight={500}
                        px={4}
                        py={2}
                        flex={'50%'}
                        key={college?.id}
                      >
                        Rating: {college.rating ?? '--'}/5
                      </Text>
                    ))}
                  </HStack>
                </VStack>
                <VStack width={'100%'} alignItems={'start'}>
                  <Text fontWeight={500}>Course Comparison</Text>
                  <SimpleGrid
                    columns={2}
                    width={'100%'}
                    gap={0}
                    background={'gray.50'}
                    rounded={'md'}
                    flexDirection={{ base: 'column', md: 'row' }}
                    alignItems={{ base: 'start', md: 'center' }}
                  >
                    {collegeCompare?.map(({ college }, index) => (
                      <ComparisionBadge
                        badgeText={college?.courses ?? []}
                        key={index}
                      />
                    ))}
                  </SimpleGrid>
                </VStack>
                <VStack width={'100%'} alignItems={'start'}>
                  <Text fontWeight={500}>Fee Comparison</Text>
                  <Flex
                    width={'100%'}
                    flexDirection={{ base: 'column', md: 'row' }}
                  >
                    {collegeCompare?.map(({ courses }, index) => (
                      <ComparsionTable
                        key={index}
                        comparisionData={courses}
                        isCollege={true}
                      />
                    ))}
                  </Flex>
                </VStack>{' '}
              </>
            ) : (
              <NotFound message="Select college to compare" />
            )}
            <Button px={6} onClick={compareComplete} alignSelf={'end'}>
              Done
            </Button>
          </VStack>
        </VStack>
      </ModalComponent>
    </>
  );
};
