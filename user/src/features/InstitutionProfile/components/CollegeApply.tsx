import { Button, HStack, Text, VStack, useDisclosure } from '@chakra-ui/react';
import { ArrowRightWhite } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { selectOptionType } from '@eduPlatform/components/Elements/Form/types';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { Institutions } from '@eduPlatform/enum';
import { useViewProfileQuery } from '@eduPlatform/features/UserProfile';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { z } from 'zod';
import { ClassificationType } from '../constants';
import { useApplyCollegeForm } from '../hooks/form/useApplyCollegeForm';
import { useApplyLevelList } from '../hooks/query/useInstitutionApply';
import { applyCollegeSchema } from '../schema/applyCollegeSchema';
import { InstitutionParamsType } from '../types';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';

export const CollegeApply = () => {
  const { onOpen, onClose, isOpen } = useDisclosure();
  const { applyCollegeMethods, onSubmit, isPending } = useApplyCollegeForm();
  const { data: userData } = useViewProfileQuery();
  const { slug } = useParams<InstitutionParamsType>();

  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  const { data: levelData } = useApplyLevelList(
    slug ?? '',
    entity_type ?? '',
    isOpen,
  );
  const options = levelData?.map(({ id, name }) =>
    Object.assign({ value: { id: id.toString(), name: name }, label: name }),
  );
  useEffect(() => {
    if (userData) {
      applyCollegeMethods.reset({
        full_name: userData?.full_name,
        email: userData?.email,
        phone_number: userData?.phone_number,
        classification_type:
          entity_type === Institutions.college
            ? ClassificationType.college
            : ClassificationType.school,
        parent_name: '',
        parent_phone_number: '',
      });
    }
  }, [userData]);

  const apply = async (data: z.infer<typeof applyCollegeSchema>) => {
    await onSubmit(data);
    applyCollegeMethods.reset();
    onClose();
  };
  const onCancel = () => {
    applyCollegeMethods.reset();
    onClose();
  };
  return (
    <>
      {entity_type !== Institutions.university && (
        <Button
          color="white"
          onClick={onOpen}
          variant={'outline'}
          borderColor={'white'}
          rightIcon={<ArrowRightWhite />}
        >
          Apply Now
        </Button>
      )}
      <ModalComponent
        buttonProps={{
          display: 'none',
        }}
        modalProps={{ size: { base: 'xs', sm: 'md', md: 'xl', lg: '3xl' } }}
        onClose={onClose}
        onOpen={onOpen}
        isOpen={isOpen}
        hasCrossButton={true}
        hasFooter={false}
      >
        <VStack
          gap={4}
          width={'100%'}
          py={10}
          as={'form'}
          onSubmit={applyCollegeMethods.handleSubmit(apply)}
        >
          <Text
            textAlign={'center'}
            fontSize={{ base: 'xl', lg: '24px' }}
            fontWeight={800}
          >
            Apply for {entity_type}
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
                control={applyCollegeMethods.control}
                label={'Full Name'}
                placeholder={'Enter full name'}
                hasBorder={true}
                isDisabled
                background={'gray.100'}
                color={'gray.500'}
              />
              <FormControl
                name="email"
                inputControl={'input'}
                control={applyCollegeMethods.control}
                label={'E-mail'}
                placeholder={'Enter Email'}
                hasBorder={true}
                isDisabled
                background={'gray.100'}
                color={'gray.500'}
              />
            </HStack>
            <HStack
              width={'100%'}
              gap={{ base: 4, lg: 8 }}
              flexDirection={{ base: 'column', lg: 'row' }}
            >
              <FormControl
                name="phone_number"
                inputControl={'input'}
                control={applyCollegeMethods.control}
                label={'Phone Number'}
                placeholder={'Enter Phone Number'}
                hasBorder={true}
                isDisabled
                background={'gray.100'}
                color={'gray.500'}
              />
              <FormControl
                name="classification_data"
                width={'50%'}
                control={applyCollegeMethods.control}
                label={
                  entity_type === Institutions.college ? 'Course' : 'Level'
                }
                inputControl="single_select"
                selectOption={options as selectOptionType[]}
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
                control={applyCollegeMethods.control}
                label={'Parent Name'}
                placeholder={'Enter Full Name'}
                hasBorder={true}
              />
              <FormControl
                name="parent_phone_number"
                inputControl={'input'}
                control={applyCollegeMethods.control}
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
