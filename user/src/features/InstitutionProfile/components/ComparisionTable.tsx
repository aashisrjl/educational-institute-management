import { HStack, Table, Tbody, Td, Text, Tr, VStack } from '@chakra-ui/react';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ComparisionBadge } from './ComparisionBadge';
type ComparisionDataType = {
  id: number;
  course_name: string;
  course_description: string;
  course_fee: string;
  college_name: string;
};

export const ComparsionTable = ({
  comparisionData,
  isCollege,
}: {
  comparisionData: ComparisionDataType[];
  isCollege: boolean;
}) => {
  return (
    <>
      {!comparisionData?.length ? (
        <VStack flex={'100%'}>
          <NotFound />
        </VStack>
      ) : (
        <Table>
          <Tbody color={'gray.600'}>
            {comparisionData?.map(
              ({ course_name, college_name, course_fee, id }) => (
                <Tr key={id} _odd={{ background: 'gray.50' }}>
                  <Td borderColor={'gray.200'} borderWidth={1}>
                    <HStack
                      fontSize={'sm'}
                      alignItems={'start'}
                      flexDirection={{ base: 'column', lg: 'row' }}
                    >
                      <ComparisionBadge
                        badgeText={isCollege ? [course_name] : [college_name]}
                      />
                      <Text>
                        {course_fee ? `Rs. ${course_fee} ` : '- - - '}
                        /- Fees Per Year
                      </Text>
                    </HStack>
                  </Td>
                </Tr>
              ),
            )}
          </Tbody>
        </Table>
      )}
    </>
  );
};
