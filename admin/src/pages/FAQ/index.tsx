import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  Flex,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Text,
  Tooltip,
  useDisclosure,
} from "@chakra-ui/react";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import FormControl from "@sikaai/components/form/FormControl";
import { useForm } from "react-hook-form";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { sikaai_colors } from "@sikaai/theme/color";
import { Search2Icon } from "@chakra-ui/icons";
import { AddCircleIcon, EditIcon, TrashIcon } from "@sikaai/assets/svgs";
import {
  IFaq,
  useCreateFaq,
  useDelFaq,
  useGetFaq,
  useUpdateFaq,
  useUpdateSequenceNumber,
} from "@sikaai/service/service-faq";
import httpStatus from "http-status";
import { useEffect, useState } from "react";
import parse from "html-react-parser";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { reorder } from "@sikaai/utils/ConvertToBase64";

const initialValue = {
  id: 0,
  question: "",
  answer: "",
  sequence_number: 0,
};

const schema = Yup.object().shape({
  question: Yup.string().required("This field is required."),
  answer: Yup.string().required("This field is required."),
});

const FAQ = () => {
  // TODO: is this better or initialization is better
  const [items, setItems] = useState<any[]>([]);
  const [editId, setEditId] = useState<null | number>(null);
  const [delId, setDelId] = useState<number>();
  const [isEdit, setEdit] = useState(false);
  const [searchText, setSearchText] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const { handleSubmit: handleDeleteSubmit } = useForm();

  const {
    isOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const {
    isOpen: isModalDelete,
    onOpen: onDelModalOpen,
    onClose: onDelModalClose,
  } = useDisclosure();

  const { mutateAsync: createFaq, isLoading: isCreatingFaq } = useCreateFaq();
  const { mutateAsync: updateFaq, isLoading: isUpdatingFaq } = useUpdateFaq();
  const { mutateAsync: delFaq, isLoading: isDeletingFaq } = useDelFaq();
  const { data: dataFaq } = useGetFaq();
  const { mutate: updateSequence } = useUpdateSequenceNumber();

  useEffect(() => {
    setItems(dataFaq ?? []);
  }, [dataFaq]);

  useEffect(() => {
    const editData = dataFaq?.find(item => item.id == editId);
    reset({
      ...editData,
      sequence_number: Math.round(Math.random() * 300),
    });
  }, [editId]);

  const onCloseHandler = () => {
    onModalClose();
    reset(initialValue);
    setEditId(null);
    setEdit(false);
  };

  const onSubmitHandler = async (faqs: IFaq) => {
    if (isEdit && editId !== null) {
      const response = await updateFaq({
        ...faqs,
        id: editId,
      });
      if (response.status === httpStatus.OK) {
        onCloseHandler();
      }
    } else {
      const response = await createFaq({
        ...faqs,
      });
      if (response.status === httpStatus.CREATED) {
        onCloseHandler();
      }
    }
  };

  const handleDelete = async (id: number) => {
    const response = await delFaq(id.toString());
    if (response.status === httpStatus.NO_CONTENT) {
      onDelModalClose();
    }
  };

  const onDragEnd = ({ destination, source }: any) => {
    if (!destination) return;

    const newItems = reorder(items, source.index, destination.index);

    // const newItemSequence = newItems.map(
    //   (el: any, index) => (el[index] = { ...el })
    // );

    // const newTable = newItemSequence.map(item => {
    //   return item.id;
    // });

    setItems(newItems);
    const num = Math.random() * 300;
    updateSequence({
      faq_list: newItems.map((item, index) => ({
        id: item.id,
        sequence_number: Math.floor(num + index),
      })),
    });
  };

  const foundFaq = items.filter(item => item.question.includes(searchText));

  return (
    <>
      <BreadCrumb
        items={[]}
        title={{
          name: "Frequently Asked Question (FAQ'S)",
          route: `${NAVIGATION_ROUTES.FAQ}`,
        }}
      />

      <Box background={sikaai_colors.white} p={3} borderRadius={12}>
        <Flex
          justify={"space-between"}
          mb={4}
          flexDirection={{ base: "column", md: "row" }}
          rowGap={2}
        >
          <InputGroup maxW={356}>
            <InputRightElement pointerEvents="none">
              <Search2Icon color="gray.300" />
            </InputRightElement>
            <Input
              placeholder="Search"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
          </InputGroup>
          <Button
            size={"fit"}
            leftIcon={<AddCircleIcon />}
            outline="none"
            border={"none"}
            onClick={onModalOpen}
          >
            Add FAQ
          </Button>
        </Flex>

        <ModalForm
          isLoading={isUpdatingFaq || isCreatingFaq}
          isModalOpen={isOpen}
          title={isEdit ? "Edit FAQ" : "Add FAQ"}
          closeModal={onCloseHandler}
          resetButttonText={"Cancel"}
          submitButtonText={isEdit ? "Update" : "Add"}
          submitHandler={handleSubmit(onSubmitHandler)}
          overflowY="visible"
          isFocusTrap={false}
        >
          <>
            <FormControl
              control="input"
              size="lg"
              register={register}
              name="question"
              placeholder={"Your question"}
              label={"Question"}
              error={errors?.question?.message || ""}
              required
            />
            {isOpen && (
              <FormControl
                control="editor"
                name="answer"
                label={"Answer"}
                height={"100"}
                placeholder={"Type here ..."}
                data={watch("answer")}
                onChange={(data: string) => setValue("answer", data)}
                error={errors?.answer?.message ?? ""}
                required
              />
            )}
          </>
        </ModalForm>

        <ModalForm
          modalSize="md"
          isLoading={isDeletingFaq}
          isModalOpen={isModalDelete}
          title={"Delete"}
          closeModal={onDelModalClose}
          resetButttonText={"Cancel"}
          submitButtonText={"Yes"}
          submitHandler={handleDeleteSubmit(
            () => delId !== undefined && handleDelete(delId)
          )}
        >
          <Text> Are you sure you want to delete?</Text>
        </ModalForm>
        <Accordion defaultChecked={true} allowMultiple>
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="droppable-list">
              {(provided: any) => (
                <Box ref={provided.innerRef} {...provided.droppableProps}>
                  {foundFaq?.map((faq, index) => {
                    return (
                      <Draggable
                        draggableId={faq?.id?.toString()}
                        index={index}
                        key={faq.id}
                      >
                        {(provided, snapshot) => (
                          <Box
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            width="100%"
                            background={
                              snapshot.isDragging ? "gray.50" : "initial"
                            }
                            borderRadius={"2px"}
                            p={2}
                            px={6}
                            alignItems={"center"}
                            marginBottom={4}
                          >
                            <AccordionItem key={faq?.id} border={"none"}>
                              <AccordionButton
                                _expanded={{
                                  color: sikaai_colors.primary,
                                }}
                                bg={sikaai_colors.secondary}
                                borderRadius={"8px"}
                                sx={{
                                  borderStyle: "none",
                                  "&: hover": {
                                    bg: sikaai_colors.secondary,
                                  },
                                }}
                              >
                                <Box
                                  as="span"
                                  flex="1"
                                  textAlign="left"
                                  color={sikaai_colors.primary}
                                >
                                  <Flex gap={3} alignItems={"center"}>
                                    {index + 1}
                                    <Text>{faq?.question}</Text>
                                  </Flex>
                                </Box>
                                <AccordionIcon />
                              </AccordionButton>
                              <AccordionPanel
                                background={sikaai_colors.primary_light}
                                borderRadius={"0 0 8px 8px"}
                                pl={8}
                                pb={0}
                              >
                                <Box
                                  py={3}
                                  color={sikaai_colors.accordion_text}
                                >
                                  {parse(faq?.answer)}
                                </Box>
                                <Flex
                                  justify={"flex-end"}
                                  alignItems={"center"}
                                  py={1}
                                >
                                  <Tooltip
                                    hasArrow
                                    label="Edit"
                                    bg={sikaai_colors.tooltip_gray}
                                    color={sikaai_colors.white}
                                  >
                                    <IconButton
                                      width={"22px"}
                                      onClick={() => {
                                        setEditId(faq?.id ?? null);
                                        setEdit(true);
                                        onModalOpen();
                                      }}
                                      aria-label="settings"
                                      bgColor={"transparent"}
                                      icon={<EditIcon />}
                                      sx={{
                                        "&:hover": {
                                          bgColor: "transparent",
                                        },
                                        "&:focus": {
                                          outline: "none",
                                        },
                                        "&:disabled": {
                                          background: "none !important",
                                        },
                                      }}
                                    />
                                  </Tooltip>
                                  <Tooltip
                                    hasArrow
                                    label="Delete"
                                    bg={sikaai_colors.tooltip_gray}
                                    color={sikaai_colors.white}
                                  >
                                    <IconButton
                                      width={"20px"}
                                      aria-label="settings"
                                      bgColor={"transparent"}
                                      icon={<TrashIcon />}
                                      onClick={() => {
                                        onDelModalOpen();
                                        setDelId(faq?.id);
                                      }}
                                      sx={{
                                        "&:hover": {
                                          bgColor: "transparent",
                                        },
                                        "&:focus": {
                                          outline: "none",
                                        },
                                        "&:disabled": {
                                          background: "none !important",
                                        },
                                      }}
                                    />
                                  </Tooltip>
                                </Flex>
                              </AccordionPanel>
                            </AccordionItem>
                          </Box>
                        )}
                      </Draggable>
                    );
                  })}
                </Box>
              )}
            </Droppable>
          </DragDropContext>
        </Accordion>
      </Box>
    </>
  );
};
export default FAQ;
