import { Button, HStack, Text, VStack } from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { selectOptionType } from '@eduPlatform/components/Elements/Form/types';
import { gender } from '@eduPlatform/constants';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { format } from 'date-fns';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import registerSchema from '../schema/register';
import { StepperFormProps } from '../types';
import { AuthLayout } from '@eduPlatform/components/Elements';
export const UserDetails = ({
  control,
  onClickFunction,
  options,
}: StepperFormProps<z.infer<typeof registerSchema>>) => {
  const navigate = useNavigate();
  const today = format(new Date(), 'yyyy-MM-dd');
  return (
    <>
      {control && (
        <AuthLayout>
          <VStack gap={4} width={'100%'}>
            <VStack alignItems={'flex-start'} width={'100%'}>
              <Text fontWeight={'bolder'} fontSize={'xl'}>
                Registration
              </Text>
              <Text color={'gray.500'} fontSize={{ base: 'sm', lg: 'md' }}>
                Please kindly fill up the following form for registration
              </Text>
            </VStack>

            <VStack width={'100%'} gap={4}>
              <HStack
                width={'100%'}
                gap={8}
                flexDirection={{ base: 'column', lg: 'row' }}
              >
                <FormControl
                  name="first_name"
                  inputControl={'input'}
                  control={control}
                  label={'First Name'}
                  placeholder={'Enter First name'}
                  required={true}
                  hasBorder={true}
                />
                <FormControl
                  name="middle_name"
                  inputControl={'input'}
                  control={control}
                  label={'Middle Name'}
                  placeholder={'Enter Middle name'}
                  hasBorder={true}
                />
              </HStack>
              <HStack
                width={'100%'}
                gap={8}
                flexDirection={{ base: 'column', lg: 'row' }}
              >
                <FormControl
                  name="last_name"
                  inputControl={'input'}
                  control={control}
                  label={'Last Name'}
                  placeholder={'Enter Last name'}
                  required={true}
                  hasBorder={true}
                />
                <FormControl
                  name="phone_number"
                  inputControl={'input'}
                  control={control}
                  label={'Mobile Number'}
                  placeholder={'Enter Mobile Number'}
                  required={true}
                  hasBorder={true}
                />
              </HStack>
              <HStack
                width={'100%'}
                gap={8}
                flexDirection={{ base: 'column', lg: 'row' }}
              >
                <FormControl
                  name="dob"
                  inputControl={'date'}
                  control={control}
                  label={'Date of Birth'}
                  placeholder={'Date of Birth'}
                  required={true}
                  hasBorder={true}
                  max={today}
                />
                <FormControl
                  name="user_education"
                  control={control}
                  label="Education Level"
                  inputControl="single_select"
                  required={true}
                  isSearchable={false}
                  selectOption={options as unknown as selectOptionType[]}
                />
              </HStack>
              <HStack
                width={'100%'}
                gap={8}
                flexDirection={{ base: 'column', lg: 'row' }}
              >
                <FormControl
                  name="email"
                  inputControl={'input'}
                  control={control}
                  label={'Email'}
                  placeholder={'Enter Email'}
                  required={true}
                  hasBorder={true}
                />

                <FormControl
                  name="address"
                  inputControl={'input'}
                  control={control}
                  label={'Address'}
                  placeholder={'Enter Address'}
                  required={true}
                  hasBorder={true}
                />
              </HStack>
              <HStack
                width={'100%'}
                gap={8}
                flexDirection={{ base: 'column', lg: 'row' }}
              >
                <FormControl
                  name="education_level"
                  control={control}
                  label="Preference"
                  inputControl="single_select"
                  required={true}
                  isSearchable={false}
                  selectOption={options as unknown as selectOptionType[]}
                />
                <FormControl
                  required={true}
                  name="previous_institution"
                  inputControl={'input'}
                  control={control}
                  label={'Previous institution'}
                  placeholder={'Previous institution'}
                  color={'gray.500'}
                  hasBorder
                />
              </HStack>
              <HStack
                width={'100%'}
                gap={8}
                flexDirection={{ base: 'column', lg: 'row' }}
              >
                <FormControl
                  required={true}
                  name="gender"
                  inputControl={'radio'}
                  control={control}
                  label={'Gender'}
                  columns={{ base: 1, sm: 3 }}
                  gap={10}
                  radioLabels={gender}
                  color={'gray.500'}
                />
              </HStack>
            </VStack>

            <VStack gap={4} width={'100%'}>
              <HStack justifyContent={'space-between'} width={'100%'}>
                <Button
                  display={'flex'}
                  variant={'outline'}
                  onClick={() => navigate(ROUTES.LANDING)}
                >
                  Go Back
                </Button>
                <Button display={'flex'} onClick={onClickFunction}>
                  Next
                </Button>
              </HStack>
              <HStack fontSize={'sm'}>
                <Text color={'gray.700'}>Already have an account?</Text>
                <Text color={'primaryColor'}>
                  <RouterLink to={ROUTES.PUBLIC.generateFullPath('LOGIN')}>
                    Login
                  </RouterLink>
                </Text>
              </HStack>
            </VStack>
          </VStack>
        </AuthLayout>
      )}
    </>
  );
};
