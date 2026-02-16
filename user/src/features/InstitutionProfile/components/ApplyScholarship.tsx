import { Button, HStack, Text, VStack, useDisclosure } from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { useViewProfileQuery } from '@eduPlatform/features/UserProfile';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { useEffect } from 'react';
import { z } from 'zod';
import { useScholarshipForm } from '../hooks/form/useScholarshipForm';
import { scholarshipSchema } from '../schema';
import { LearnMoreButton } from '@eduPlatform/components/Elements/Button/More';

export const ApplyScholarship = ({
  id,
  scholarshipTitle,
  isDisabled,
  buttonText,
}: {
  id: number;
  scholarshipTitle: string;
  isDisabled: boolean;
  buttonText: string;
}) => {
  const { onOpen, onClose, isOpen } = useDisclosure();
  const { scholarshipMethods, onSubmit, isPending } = useScholarshipForm();
  const { data: userData } = useViewProfileQuery();
  const { data: isAuthenticated } = useIsAuthentication();
  useEffect(() => {
    if (userData) {
      const { full_name, email, phone_number, address } = userData;
      scholarshipMethods.reset({
        id,
        full_name,
        email,
        phone_number,
        address,
        parent_name: '',
        parent_contact: '',
      });
    }
  }, [userData]);

  const applyScholarship = async (data: z.infer<typeof scholarshipSchema>) => {
    await onSubmit(data);
    scholarshipMethods.reset();
    onClose();
  };

  const onCancel = () => {
    scholarshipMethods.reset();
    onClose();
  };

  return (
    <>
      <LearnMoreButton
        path="/"
        title={buttonText}
        buttonProps={{
          onClick: isAuthenticated ? onOpen : () => null,
          fontWeight: 500,
          isDisabled: isDisabled,
        }}
      />
      <ModalComponent
        buttonText="Apply Scholarship"
        modalProps={{ size: { base: 'xs', sm: 'md', md: 'xl', lg: '3xl' } }}
        onClose={onClose}
        onOpen={onOpen}
        isOpen={isOpen}
        hasCrossButton={true}
        hasFooter={false}
        buttonProps={{ display: 'none' }}
      >
        <VStack
          gap={4}
          width={'100%'}
          py={10}
          as={'form'}
          onSubmit={scholarshipMethods.handleSubmit(applyScholarship)}
        >
          <Text
            textAlign={'center'}
            fontSize={{ base: 'xl', lg: '24px' }}
            fontWeight={800}
          >
            Apply for Scholarship
          </Text>
          <Text
            alignSelf={'start'}
            fontSize={{ base: 'lg', lg: 'xl' }}
            fontWeight={800}
          >
            {scholarshipTitle}
          </Text>
          <VStack width={'100%'} gap={4}>
            <HStack
              width={'100%'}
              gap={{ base: 4, lg: 8 }}
              flexDirection={{ base: 'column', lg: 'row' }}
            >
              <FormControl
                name="full_name"
                inputControl={'input'}
                control={scholarshipMethods.control}
                label={'Full Name'}
                placeholder={'Enter full name'}
                hasBorder={true}
                isDisabled={true}
              />
              <FormControl
                name="email"
                inputControl={'input'}
                control={scholarshipMethods.control}
                label={'E-mail'}
                placeholder={'Enter Email'}
                hasBorder={true}
                isDisabled={true}
              />
            </HStack>
            <HStack
              width={'100%'}
              gap={{ base: 4, lg: 8 }}
              flexDirection={{ base: 'column', lg: 'row' }}
            >
              <FormControl
                name="address"
                inputControl={'input'}
                control={scholarshipMethods.control}
                label={'Address'}
                placeholder={'Enter Address'}
                hasBorder={true}
                isDisabled={true}
              />
              <FormControl
                name="phone_number"
                inputControl={'input'}
                control={scholarshipMethods.control}
                label={'Phone Number'}
                placeholder={'Enter Phone Number'}
                hasBorder={true}
                isDisabled={true}
              />
            </HStack>
            <HStack
              width={'100%'}
              gap={{ base: 4, lg: 8 }}
              flexDirection={{ base: 'column', lg: 'row' }}
            >
              <FormControl
                name="parent_name"
                inputControl={'input'}
                control={scholarshipMethods.control}
                label={'Parent Name'}
                placeholder={'Enter full name'}
                hasBorder={true}
              />
              <FormControl
                name="parent_contact"
                inputControl={'input'}
                control={scholarshipMethods.control}
                label={'Parent Contact Number'}
                placeholder={'Enter Contact Number'}
                hasBorder={true}
              />
            </HStack>
            <HStack width={'100%'} justifyContent={'end'}>
              <Button variant={'light_red'} px={6} onClick={onCancel}>
                Cancel
              </Button>
              <Button px={6} type="submit" isLoading={isPending}>
                Submit
              </Button>
            </HStack>
          </VStack>
        </VStack>
      </ModalComponent>
    </>
  );
};
