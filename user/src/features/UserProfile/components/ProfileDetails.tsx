import {
  Box,
  Flex,
  Table,
  Tbody,
  Td,
  Text,
  Tr,
  VStack,
} from '@chakra-ui/react';
import {
  AddressIcon,
  Calender,
  Call,
  EducationLevel,
  SMS,
  User,
} from '@eduPlatform/assets/svg';
import { colors } from '@eduPlatform/theme';
import { UserDetails } from '../type';

const field = {
  dob: 'Date of Birth',
  gender: 'Gender',
  phone_number: 'Mobile Number',
  email: 'Email',
  address: 'Address',
  user_education: 'Education Level',
  previous_institution: 'Previous Institution',
};

const icons = {
  dob: <Calender />,
  gender: <User />,
  phone_number: <Call />,
  email: <SMS />,
  address: <AddressIcon />,
  user_education: <EducationLevel />,
  previous_institution: <EducationLevel />,
};

export const ProfileDetails = ({
  personalDetailData,
}: {
  personalDetailData: UserDetails;
}) => {
  return (
    <VStack
      alignItems={'start'}
      width={'100%'}
      boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
      borderRadius={'20px'}
      p={6}
      pb={0}
    >
      <Text fontSize={'xl'} fontWeight={'bold'}>
        Personal Details
      </Text>
      <Table minW={{ base: '300px', xl: 'unset' }}>
        <Tbody fontSize={{ base: 'sm', '2xl': 'md' }}>
          {Object.keys(field).map((key: string) => (
            <Tr key={key}>
              <Td
                pl={0}
                fontWeight={600}
                whiteSpace={{ base: 'wrap', sm: 'nowrap' }}
                pr={{ base: 1, sm: 6 }}
              >
                <Flex gap={2}>
                  <Box>{icons[key as keyof UserDetails]}</Box>
                  {field[key as keyof UserDetails]}
                </Flex>
              </Td>
              {personalDetailData && (
                <Td pl={{ base: 1, sm: 6 }}>
                  <Flex gap={{ base: 1, sm: 4 }}>
                    <Text>:</Text>
                    <Text whiteSpace={'wrap'} wordBreak={'break-word'}>
                      {key in personalDetailData
                        ? personalDetailData[key as keyof UserDetails]
                        : ''}
                    </Text>
                  </Flex>
                </Td>
              )}
            </Tr>
          ))}
        </Tbody>
      </Table>
    </VStack>
  );
};
