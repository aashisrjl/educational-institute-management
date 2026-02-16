import { Button, HStack, Text, VStack, useDisclosure } from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { z } from 'zod';
import { useCollegeClaimForm } from '../hooks/form/useCollegeClaimForm';
import { claimCollegeSchema } from '../schema';
import { InstitutionParamsType } from '../types';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';

export const CollegeClaim = ({ id }: { id: number }) => {
  const { onOpen, onClose, isOpen } = useDisclosure();
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  const { collegeClaimMethods, onSubmit, isPending } = useCollegeClaimForm(
    id,
    entity_type ?? '',
  );

  const claimCollege = async (data: z.infer<typeof claimCollegeSchema>) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <ModalComponent
      buttonText={`Claim this ${entity_type}`}
      buttonProps={{
        variant: 'ghost',
        borderColor: 'white',
        color: 'white',
        borderWidth: '1px',
        _hover: { background: 'primary.500' },
      }}
      modalProps={{ size: { base: 'xs', sm: 'md', md: 'xl', lg: '3xl' } }}
      onClose={onClose}
      onOpen={onOpen}
      isOpen={isOpen}
      hasCrossButton={true}
      hasFooter={false}
      displayAlwaysText={true}
    >
      <VStack
        gap={4}
        width={'100%'}
        py={10}
        as={'form'}
        onSubmit={collegeClaimMethods.handleSubmit(claimCollege)}
      >
        <Text
          textAlign={'center'}
          fontSize={{ base: 'xl', lg: '24px' }}
          fontWeight={800}
        >
          Claim this {entity_type ?? ''}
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
              control={collegeClaimMethods.control}
              label={'Full name'}
              placeholder={'Enter full name'}
              hasBorder={true}
            />
            <FormControl
              name="official_email"
              inputControl={'input'}
              control={collegeClaimMethods.control}
              label={'E-mail'}
              placeholder={'Enter Email'}
              hasBorder={true}
            />
          </HStack>
          <HStack
            width={'100%'}
            gap={{ base: 4, lg: 8 }}
            flexDirection={{ base: 'column', lg: 'row' }}
          >
            <FormControl
              name="mobile_no"
              inputControl={'input'}
              control={collegeClaimMethods.control}
              label={'Phone Number'}
              placeholder={'Enter Phone Number'}
              hasBorder={true}
            />
            <FormControl
              name="linked_in_url"
              inputControl={'input'}
              control={collegeClaimMethods.control}
              label={'Linkedin Profile'}
              placeholder={'Enter Linkedin Profile'}
              hasBorder={true}
            />
          </HStack>
          <HStack
            width={'100%'}
            gap={{ base: 4, lg: 8 }}
            flexDirection={{ base: 'column', lg: 'row' }}
          >
            <FormControl
              name="landline_no"
              inputControl={'input'}
              control={collegeClaimMethods.control}
              label={'Landline'}
              placeholder={'Enter Landline Number'}
              hasBorder={true}
            />
            <FormControl
              name="designation"
              control={collegeClaimMethods.control}
              label="Designation"
              inputControl="input"
              placeholder="Enter designation"
              hasBorder={true}
            />
          </HStack>
          <HStack width={'100%'} justifyContent={'end'}>
            <Button variant={'light_red'} px={6} onClick={onClose}>
              Cancel
            </Button>
            <Button px={6} type="submit" isLoading={isPending}>
              Submit
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </ModalComponent>
  );
};
