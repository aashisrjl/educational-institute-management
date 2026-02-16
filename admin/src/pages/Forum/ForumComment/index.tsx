import {
  Box,
  Button,
  Flex,
  Grid,
  Image,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverCloseButton,
  PopoverContent,
  PopoverTrigger,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { PinIcon, ThreeDotsIcon } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useGetForumById } from "@sikaai/service/sikaai-forum";
import {
  useCreateComment,
  useGetComment,
  useGetCommentById,
  useUpdateComment,
  useDeleteComment,
} from "@sikaai/service/sikaai-forumComment";
import { sikaai_colors } from "@sikaai/theme/color";
import { timeAgo } from "@sikaai/utils/TimeAgoFunction";
import httpStatus from "http-status";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import DropzoneComponent from "@sikaai/components/form/DropzoneComponent";

const defaultValues = {
  text_content: "",
  is_pinned_comment: true,
};

const validationSchema = Yup.object({
  text_content: Yup.string().required("Please enter your answer first."),
});

const ForumComment = () => {
  const [commentId, setCommentId] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const [isEdit, setEdit] = useState(false);
  const [isPin, setIsPin] = useState(false);
  const [previewBanner, setPreviewBanner] = useState("");
  const [acceptedFiles, setAcceptedFiles] = useState<Blob[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema),
  });
  const { id: forumId = "" } = useParams();

  // react queries
  const { mutateAsync: createComment, isLoading: isCreatingComment } =
    useCreateComment();
  const { data: dataForum } = useGetForumById({ id: forumId });
  const { data: dataComments } = useGetComment({ id: forumId });
  const { data: dataComment } = useGetCommentById({
    forum_id: forumId,
    id: commentId,
  });
  const { mutateAsync: updateComment, isLoading: isUpdatingComment } =
    useUpdateComment();
  const { mutateAsync: deleteComment, isLoading: isDeletingComment } =
    useDeleteComment();
  // react queries end

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const {
    isOpen: isEditModalOpen,
    onOpen: onEditModalOpen,
    onClose: onEditModalClose,
  } = useDisclosure();

  const {
    isOpen: isUnpinModalOpen,
    onOpen: onUnpinModalOpen,
    onClose: onUnpinModalClose,
  } = useDisclosure();

  const onSubmitHandler = async (commentDetails: typeof defaultValues) => {
    if (isEdit || isPin) {
      const response = await updateComment({
        ...commentDetails,
        image_content: acceptedFiles?.[0],
        forum_id: forumId,
        id: commentId,
        is_pinned_comment: isPin
          ? !commentDetails.is_pinned_comment
          : commentDetails.is_pinned_comment,
      });

      if (response.status === httpStatus.OK) {
        setEdit(false);
        setIsPin(false);
        setCommentId("");
        onEditModalClose();
        setAcceptedFiles([]);
        setPreviewBanner("");
        onUnpinModalClose();
        // setIsSubmitted(false);
        reset(defaultValues);
      }
    } else {
      const response = await createComment({
        ...commentDetails,
        image_content: acceptedFiles?.[0],
        id: forumId,
        is_pinned_comment: true,
      });

      if (response.status === httpStatus.CREATED) {
        setAcceptedFiles([]);
        setPreviewBanner("");
        reset(defaultValues);
        setIsSubmitted(!isSubmitted);
      }
    }
  };

  const handleDelete = async () => {
    try {
      const response = await deleteComment({ forum_id: forumId, id: deleteId });
      if (response.status === httpStatus.NO_CONTENT) {
        onModalClose();
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (isEdit || isPin) {
      reset({
        ...defaultValues,
        text_content: dataComment?.text_content,
        is_pinned_comment: dataComment?.is_pinned_comment,
      });
      setPreviewBanner(dataComment?.image_content || "");
    }
  }, [dataComment, isEdit, isPin]);

  return (
    <>
      <BreadCrumb
        title={{ name: "Forums", route: `${NAVIGATION_ROUTES.FORUM}` }}
        items={[
          {
            name: `Answer`,
            route: ``,
          },
        ]}
      />

      <Box backgroundColor={sikaai_colors.gray} p={4} borderRadius={10} mb={2}>
        <Flex alignItems={"center"} gap={3}>
          <Image
            borderRadius="full"
            boxSize="36px"
            // src={dataForum?.question_image}
            src="https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?size=626&ext=jpg&ga=GA1.2.2080231550.1678086178&semt=robertav1_2_sidr"
            alt="profile"
          />
          <Text>{dataForum?.question_text}</Text>
        </Flex>
        <Box marginLeft={45}>
          <Flex gap={3}>
            <Text color={"blue"}>{dataForum?.full_name}</Text>
            <Text color={sikaai_colors.gray_text}>
              {dataForum && timeAgo(dataForum?.created_at)}
            </Text>
          </Flex>
        </Box>
      </Box>
      <Box backgroundColor={sikaai_colors.white} p={4} borderRadius={10}>
        <Flex mt={5} gap={3} direction={"column"}>
          <FormControl
            control="textArea"
            size="lg"
            register={register}
            name="text_content"
            placeholder="Your answer ......"
            label={"Write your answer..."}
            error={errors?.text_content?.message ?? ""}
          />
          <DropzoneComponent
            setAcceptedFiles={setAcceptedFiles}
            helperText="Please Upload Files of size smaller than 10MB"
            imagePreview={previewBanner}
            accept={{
              "image/png": [".png", ".jpeg", ".jpg"],
            }}
            isSubmitted={isSubmitted}
          />
          <Button
            isLoading={isCreatingComment}
            onClick={handleSubmit(onSubmitHandler)}
          >
            Post
          </Button>
        </Flex>
      </Box>

      <Box
        backgroundColor={sikaai_colors.white}
        p={4}
        borderRadius={10}
        mt={10}
      >
        <Flex justifyContent={"space-between"}>
          <Text fontWeight={"bold"} color={sikaai_colors.primary}>
            Comments
          </Text>
        </Flex>
        <Box>
          {dataComments?.length === 0 && <Text>No comments yet...</Text>}
          {dataComments?.map(dataComment => {
            return (
              <div key={dataComment?.id}>
                <Grid
                  templateColumns="max-content 1fr"
                  gap={5}
                  // bgColor={sikaai_colors.gray}
                  m={4}
                >
                  {/* TODO: image little distored */}
                  <Image
                    borderRadius="full"
                    boxSize="36px"
                    src="https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?size=626&ext=jpg&ga=GA1.2.2080231550.1678086178&semt=robertav1_2_sidr"
                    alt="profile"
                  />
                  <Box bgColor={sikaai_colors.gray} borderRadius={"8px"} p={4}>
                    <Flex justifyContent={"space-between"}>
                      <Flex gap={5}>
                        <Flex direction={"column"}>
                          <Text fontSize={"16px"} fontWeight={500}>
                            {/* TODO: if not admin then dynamic data handle */}
                            {(dataComment?.is_admin && "Admin") ||
                              dataComment?.is_admin}
                          </Text>
                          <Text
                            fontSize={"12px"}
                            fontWeight={400}
                            color={sikaai_colors.gray_text_subtext}
                          >
                            {timeAgo(dataComment?.created_at)}
                          </Text>
                        </Flex>
                        {dataComment.is_pinned_comment && <PinIcon />}
                      </Flex>
                      <Box>
                        {/*  TODO popover design change*/}
                        <Popover>
                          <PopoverTrigger>
                            <Button variant={"ghost"}>
                              <ThreeDotsIcon />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent>
                            <PopoverArrow />
                            <PopoverCloseButton />
                            <PopoverBody>
                              <Button
                                variant={"ghost"}
                                onClick={() => {
                                  setCommentId(dataComment?.id);
                                  setEdit(true);
                                  onEditModalOpen();
                                }}
                                size={"lg"}
                              >
                                Edit
                              </Button>
                            </PopoverBody>
                            <PopoverBody>
                              <Button
                                variant={"ghost"}
                                onClick={() => {
                                  setCommentId(dataComment?.id);
                                  setIsPin(true);
                                  onUnpinModalOpen();
                                }}
                                size={"lg"}
                              >
                                {dataComment?.is_pinned_comment
                                  ? "Unpin"
                                  : "Pin"}
                              </Button>
                            </PopoverBody>
                            <PopoverBody>
                              <Button
                                variant={"ghost"}
                                onClick={() => {
                                  setDeleteId(dataComment?.id);
                                  onModalOpen();
                                }}
                                size={"lg"}
                              >
                                Delete
                              </Button>
                            </PopoverBody>
                          </PopoverContent>
                        </Popover>
                      </Box>
                    </Flex>
                    <Text>{dataComment?.text_content}</Text>
                    {dataComment?.image_content && (
                      <Image
                        src={dataComment?.image_content}
                        alt="solutionImage"
                      />
                    )}
                  </Box>
                </Grid>
              </div>
            );
          })}
        </Box>
      </Box>

      {/* TODO: make generic for unpin and delete */}
      <ModalForm
        isLoading={isUpdatingComment}
        title={dataComment?.is_pinned_comment ? "Unpin" : "Pin"}
        isModalOpen={isUnpinModalOpen}
        closeModal={onUnpinModalClose}
        resetButttonText={"Cancel"}
        submitButtonText={dataComment?.is_pinned_comment ? "Unpin" : "Pin"}
        submitHandler={handleSubmit(onSubmitHandler)}
        modalSize={"sm"}
      >
        <Text>{`Are you sure you want to ${
          dataComment?.is_pinned_comment ? "Unpin" : "Pin"
        } the comment?`}</Text>
      </ModalForm>

      {/* edit */}
      <ModalForm
        isLoading={isUpdatingComment}
        title={"Edit your comments"}
        isModalOpen={isEditModalOpen}
        closeModal={() => {
          reset(defaultValues);
          setEdit(false);
          onEditModalClose();
          setAcceptedFiles([]);
          setPreviewBanner("");
        }}
        resetButttonText={"Cancel"}
        submitButtonText={"Update"}
        submitHandler={handleSubmit(onSubmitHandler)}
      >
        <FormControl
          control="textArea"
          size="lg"
          register={register}
          name="text_content"
          placeholder="Your Comment"
          label={""}
        />

        <DropzoneComponent
          setAcceptedFiles={setAcceptedFiles}
          helperText="Please Upload Files of size smaller than 10MB"
          imagePreview={previewBanner}
          accept={{
            "image/png": [".png", ".jpeg", ".jpg"],
          }}
        />
      </ModalForm>

      {/* delete */}
      <ModalForm
        isLoading={isDeletingComment}
        title={"Delete"}
        isModalOpen={isModalOpen}
        closeModal={onModalClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Delete"}
        submitHandler={handleDelete}
        modalSize={"sm"}
      >
        <Text>Are you sure you want to delete?</Text>
      </ModalForm>
    </>
  );
};

export default ForumComment;
