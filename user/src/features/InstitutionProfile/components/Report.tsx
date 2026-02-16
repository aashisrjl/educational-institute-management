import {
  Button,
  Divider,
  HStack,
  IconButton,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { AvatarDelete, Edit, Flag, ThreeDot } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { useForm } from 'react-hook-form';
import { reportStatus, reportText } from '../constants';
import { useMemo } from 'react';
import { useReportForum } from '../hooks/query/useInstitutionForum';
import { EditForum } from './EditForum';
import {
  useDeleteComments,
  useDeleteForum,
} from '../hooks/query/useForumDetail';
import { WarningSign } from '@eduPlatform/assets/images';

type ReportProps = {
  entityType: 'forum' | 'comment';
  id: number;
  forumId?: number;
  isEditable: boolean;
  type: 'forum' | 'comment' | 'reply';
  parentId?: number;
  setHideComments?: React.Dispatch<React.SetStateAction<boolean>>;
};

export const Report = ({
  entityType,
  id,
  forumId,
  isEditable,
  type,
  parentId,
  setHideComments,
}: ReportProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();
  const {
    isOpen: isEdit,
    onOpen: onEditOpen,
    onClose: onEditClose,
  } = useDisclosure();
  const { control, handleSubmit, watch, reset } = useForm<{
    report_type: string;
  }>({ defaultValues: { report_type: '' } });
  const { mutateAsync: reportForum } = useReportForum();

  const { mutateAsync: deleteForum } = useDeleteForum();
  const { mutateAsync: deleteComment } = useDeleteComments();

  const reportOptions = useMemo(() => {
    return Object.keys(reportText).map((key) => {
      return {
        label: reportText[key as keyof typeof reportText],
        value: reportStatus[key as keyof typeof reportStatus],
      };
    });
  }, []);
  const closeHandler = () => {
    reset({ report_type: '' });
    onClose();
  };
  const onSubmit = async (data: { report_type: string }) => {
    const reportData = {
      report_type: data?.report_type,
      entity_type: entityType,
      entity_id: id,
    };
    await reportForum(reportData);
    closeHandler();
  };

  const onDelete = async () => {
    entityType === 'forum'
      ? deleteForum(id)
      : type === 'comment'
        ? deleteComment({ forum_id: forumId ?? 0, id })
        : deleteComment({ forum_id: forumId ?? 0, id, comment_id: parentId });
    onDeleteClose();
  };
  return (
    <>
      <Menu>
        <MenuButton
          as={IconButton}
          variant={'ghost'}
          color={'gray.500'}
          fontSize={'sm'}
          p={2}
          gap={2}
        >
          <ThreeDot />
        </MenuButton>
        <MenuList fontSize={'sm'}>
          {!isEditable ? (
            <MenuItem icon={<Flag />} onClick={onOpen}>
              Report
            </MenuItem>
          ) : (
            <>
              <MenuItem icon={<Edit />} onClick={onEditOpen}>
                Edit
              </MenuItem>
              <MenuItem icon={<AvatarDelete />} onClick={onDeleteOpen}>
                Delete
              </MenuItem>
            </>
          )}
        </MenuList>
      </Menu>
      <EditForum
        isOpen={isEdit}
        onOpen={onEditOpen}
        onClose={onEditClose}
        type={type}
        id={id}
        parentId={parentId}
        forum={forumId}
        setHideComments={setHideComments}
      />
      <ModalComponent
        onOpen={onOpen}
        onClose={onClose}
        isOpen={isOpen}
        modalProps={{ size: { base: 'xs', sm: 'md', md: 'lg' } }}
        hasCrossButton={false}
        hasFooter={false}
        displayAlwaysText={true}
        buttonProps={{ display: 'none' }}
        hideButton={true}
      >
        <VStack
          w={'100%'}
          gap={4}
          pb={4}
          as={'form'}
          onSubmit={handleSubmit(onSubmit)}
        >
          <VStack w={'100%'} alignItems={'start'}>
            <Text fontSize={'xl'} fontWeight={'bold'}>
              Report
            </Text>
            <Divider borderColor={'gray.400'} />
          </VStack>
          <FormControl
            inputControl="radio"
            control={control}
            name="report_type"
            radioLabels={reportOptions}
          />
          <HStack width={'100%'} justifyContent={'end'} gap={4}>
            <Button variant={'light_red'} onClick={closeHandler}>
              Cancel
            </Button>
            <Button disabled={!watch('report_type')} type="submit">
              Report
            </Button>
          </HStack>
        </VStack>
      </ModalComponent>
      <ModalComponent
        onOpen={onDeleteOpen}
        onClose={onDeleteClose}
        isOpen={isDeleteOpen}
        modalProps={{ size: { base: 'xs', sm: 'md', md: 'lg' } }}
        hasCrossButton={false}
        hasFooter={false}
        displayAlwaysText={true}
        buttonProps={{ display: 'none' }}
        hideButton={true}
      >
        <VStack gap={4} width={'100%'} px={{ base: 3, md: 10 }} py={10}>
          <Text fontSize={'20px'} fontWeight={800}>
            Are you sure you want to delete?
          </Text>
          <Image src={WarningSign} height={36} />
          <HStack gap={4}>
            <Button variant={'light_red'} px={8} onClick={onDeleteClose}>
              Cancel
            </Button>
            <Button onClick={onDelete}>Delete</Button>
          </HStack>
        </VStack>
      </ModalComponent>
    </>
  );
};
