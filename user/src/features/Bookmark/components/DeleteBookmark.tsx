import {
  Button,
  HStack,
  Image,
  Text,
  VStack,
  useDisclosure,
} from '@chakra-ui/react';
import { WarningSign } from '@eduPlatform/assets/images';
import { Trash } from '@eduPlatform/assets/svg';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { useRemoveBookmarkQuery, useRemoveInstitutionBookmark } from '../hooks';

export const DeleteBookmark = ({
  bookmark_id,
  entityType,
}: {
  bookmark_id: number;
  entityType?: string;
}) => {
  const { mutateAsync: removeQuestionBookmark, isPending: isQuestionPending } =
    useRemoveBookmarkQuery();
  const {
    mutateAsync: removeInstitutionBookmark,
    isPending: isInstitutionPending,
  } = useRemoveInstitutionBookmark();
  const {
    isOpen: isModelOpen,
    onClose: onModelClose,
    onOpen: onModelOpen,
  } = useDisclosure();
  return (
    <ModalComponent
      buttonIcon={<Trash />}
      hasFooter={false}
      hasCrossButton={false}
      onClose={onModelClose}
      onOpen={onModelOpen}
      isOpen={isModelOpen}
      buttonVariant={'dark_red'}
      modalProps={{
        size: { base: 'xs', sm: 'md', md: '2xl', lg: '3xl' },
      }}
    >
      <VStack gap={10} width={'100%'} px={{ base: 3, md: 14 }} py={10}>
        <Text fontSize={'24px'} fontWeight={800}>
          Are you sure ?
        </Text>
        <Image src={WarningSign} />
        <VStack width={{ md: '456px' }} gap={6}>
          <Text textAlign={'center'}>
            Are you sure you want to remove bookmark? If yes click the
            <b> remove button below</b> .
          </Text>
          <HStack gap={6} justifyContent={'center'} width={'100%'}>
            <Button
              onClick={onModelClose}
              variant={'light_red'}
              px={6}
              width={'100%'}
            >
              Cancel
            </Button>
            <Button
              width={'100%'}
              isLoading={isQuestionPending || isInstitutionPending}
              onClick={async () => {
                entityType
                  ? await removeInstitutionBookmark({
                      id: bookmark_id ?? 0,
                      entity_type: entityType ?? '',
                    })
                  : await removeQuestionBookmark(bookmark_id ?? 0);

                onModelClose();
              }}
            >
              Remove
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </ModalComponent>
  );
};
