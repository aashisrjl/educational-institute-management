import { Button, HStack, Text, VStack, useDisclosure } from '@chakra-ui/react';
import { Edit, Upload } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { selectOptionType } from '@eduPlatform/components/Elements/Form/types';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { gender } from '@eduPlatform/constants';
import { useGetEducationLevel } from '@eduPlatform/features/Auth';
import { format } from 'date-fns';
import { useEffect } from 'react';
import { z } from 'zod';
import { useEditProfileForm } from '../hooks/form/useEditProfile';
import editProfileSchema from '../schema/edit_profile';
import { ProfilePicturePreview, Remarks } from './ProfilePicture';
import { DeactivateAccount } from './DeactivateAccount';

export const EditProfile = ({
  userPersonalData,
}: {
  userPersonalData: z.infer<typeof editProfileSchema>;
}) => {
  useEffect(() => {
    if (userPersonalData) {
      setEditMethods.reset({
        ...userPersonalData,
      });
    }
  }, [userPersonalData]);
  const { onClose, onOpen, isOpen } = useDisclosure();
  const { setEditMethods, onEdit, isPending } = useEditProfileForm(onClose);
  const { data: education_level } = useGetEducationLevel();
  const options = education_level?.map((item: { id: number; name: string }) =>
    Object.assign({ value: item.id.toString(), label: item.name }),
  );
  return (
    <ModalComponent
      onClose={() => {
        if (userPersonalData) {
          setEditMethods.reset({
            ...userPersonalData,
          });
        }
        onClose();
      }}
      onOpen={onOpen}
      isOpen={isOpen}
      buttonIcon={<Edit />}
      buttonText="Edit Profile"
      buttonProps={{ isLoading: isPending }}
      modalProps={{
        size: { base: 'xs', sm: 'md', md: '2xl', lg: '3xl', xl: '4xl' },
      }}
      hasFooter={false}
      hasCrossButton={true}
    >
      <VStack gap={4} width={'100%'}>
        <VStack width={'100%'} gap={4}>
          <Text
            textAlign={'center'}
            fontSize={{ base: 'xl', lg: '30px' }}
            fontWeight={800}
          >
            Edit your Profile
          </Text>

          <FormControl
            inputControl="image_upload"
            name="profile_picture"
            control={setEditMethods.control}
            hasCropper={true}
            aspectRatio={66 / 85}
            previewComponent={ProfilePicturePreview}
            remarksComponent={<Remarks />}
            uploadComponent={
              <Button
                variant={'primary_rounded'}
                _hover={{ background: 'primary.200' }}
                leftIcon={<Upload width={20} height={20} />}
              >
                Upload
              </Button>
            }
          />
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
              control={setEditMethods.control}
              label={'First Name'}
              placeholder={'Enter First name'}
              hasBorder={true}
            />
            <FormControl
              name="middle_name"
              inputControl={'input'}
              control={setEditMethods.control}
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
              control={setEditMethods.control}
              label={'Last Name'}
              placeholder={'Enter Last name'}
              hasBorder={true}
            />
            <FormControl
              name="phone_number"
              inputControl={'input'}
              control={setEditMethods.control}
              label={'Mobile Number'}
              placeholder={'Enter Mobile Number'}
              hasBorder={true}
              isDisabled={true}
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
              control={setEditMethods.control}
              label={'Date of Birth'}
              placeholder={'Date of Birth'}
              hasBorder={true}
              max={format(new Date(), 'yyyy-MM-dd')}
            />
            <FormControl
              name="user_education"
              control={setEditMethods.control}
              label="Education Level"
              inputControl="single_select"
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
              control={setEditMethods.control}
              label={'Email'}
              placeholder={'Enter Email'}
              hasBorder={true}
              isDisabled={true}
            />

            <FormControl
              name="address"
              inputControl={'input'}
              control={setEditMethods.control}
              label={'Address'}
              placeholder={'Enter Address'}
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
              control={setEditMethods.control}
              label="Preference"
              inputControl="single_select"
              selectOption={options as unknown as selectOptionType[]}
            />
            <FormControl
              required={true}
              name="previous_institution"
              inputControl={'input'}
              control={setEditMethods.control}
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
              control={setEditMethods.control}
              label={'Gender'}
              columns={{ base: 1, sm: 3 }}
              gap={10}
              radioLabels={gender}
              color={'gray.500'}
            />
          </HStack>
        </VStack>
        <HStack width={'100%'} mt={4}>
          <DeactivateAccount />
          <HStack justifyContent={'end'} width={'100%'}>
            <Button display={'flex'} variant={'light_red'} onClick={onClose}>
              Cancel
            </Button>
            <Button
              display={'flex'}
              onClick={setEditMethods.handleSubmit(onEdit)}
            >
              Save
            </Button>
          </HStack>
        </HStack>
      </VStack>
    </ModalComponent>
  );
};
