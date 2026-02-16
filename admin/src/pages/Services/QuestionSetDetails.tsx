import { AddIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Flex,
  HStack,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Spinner,
  Tab,
  TabIndicator,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { TrashIcon, WarningYellow } from "@sikaai/assets/svgs";
import AsyncQuestionSelect from "@sikaai/components/AsyncQuestionSelect";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import PreviewMathText from "@sikaai/components/PreviewMathText";
import { useInitData } from "@sikaai/context/index";
import { useAddTabParams } from "@sikaai/hooks/useAddTabParams";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useAddOldQuestions,
  useGetQuestionSection,
  useGetSection,
} from "@sikaai/service/service-section";
import { useDeleteQuestions } from "@sikaai/service/sikaai-question";
import { sikaai_colors } from "@sikaai/theme/color";
import { isPermissionAvailable } from "@sikaai/utils/constant";
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

interface LocationState {
  university: {
    id: string;
    name: string;
  };
  testName: string;
  setdetails: {
    id: string;
    name: string;
  };
}

const QuestionSetDetails = () => {
  const navigate = useNavigate();
  const [updateId, setUpdateId] = useState("");
  const { setParams, indexTab } = useAddTabParams({ tabKey: "tab" });

  const {
    university: { name },
    testName,
    setdetails: { name: setName, id: setId },
  } = useLocation().state as LocationState;

  const { testId = "", qSetId = "" } = useParams();
  const [tabIndex, setTabIndex] = useState(indexTab);
  const handleTabsChange = (index: number) => {
    setParams({ value: index });
    setTabIndex(index);
  };
  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const initData = useInitData();

  const permissionAvailable = isPermissionAvailable({
    permission: "update",
    data: initData?.data?.permissions["admission_test"],
  });

  const { isOpen, onOpen, onClose } = useDisclosure();

  const [selectedOption, setSelectedOption] = useState<any>(null);

  //React Queries
  const { data: sectionList, isLoading: sectionLoading } = useGetSection({
    admission_id: testId,
    questionset_id: qSetId,
  });
  const { data: sectionQuestions } = useGetQuestionSection({
    question_set_id: setId,
    section_id: sectionList ? sectionList[tabIndex]?.id : "",
  });

  const { mutateAsync: deleteMutation, isLoading: isDeleteLoading } =
    useDeleteQuestions();
  const { mutateAsync: addOldQuestion, isLoading: addLoading } =
    useAddOldQuestions();

  const onDeleteClick = async (id: string) => {
    try {
      await deleteMutation(id);
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onAddOldQuestion = async () => {
    try {
      await addOldQuestion({
        question: selectedOption?.value ?? "",
        question_set: setId,
      });
      onModalClose();
    } catch (error) {
      console.error(error);
    }
  };

  const onCloseHandler = () => {
    setUpdateId("");
    onModalClose();
    onClose();
  };

  return (
    <div>
      <Modal
        isOpen={isModalOpen}
        onClose={onModalClose}
        size={"3xl"}
        isCentered
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add Previous Question Set</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box flex={1}>
              <AsyncQuestionSelect
                section_id={sectionList ? sectionList[tabIndex]?.id : ""}
                setSelectedOption={setSelectedOption}
                questionset_id={setId}
                has_child={false}
              />
            </Box>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              mr={3}
              onClick={onModalClose}
              variant={"reset"}
            >
              Close
            </Button>
            <Button
              isLoading={addLoading}
              onClick={onAddOldQuestion}
              variant="primary"
            >
              Add
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      <ModalForm
        isModalOpen={isOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={isDeleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteClick(updateId)}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          width={"100%"}
          flexDirection={"column"}
        >
          <WarningYellow />
          <Text fontSize={"24px"} fontWeight={"bold"}>
            Are you sure?
          </Text>
          <Text fontSize={"sm"} color={"gray"}>
            You will not be able to recover it.
          </Text>
        </Box>
      </ModalForm>
      <BreadCrumb
        title={{
          name: "Admission Test",
          route: `${NAVIGATION_ROUTES.ADMISSION_TEST}`,
        }}
        items={[
          {
            name: name,
            route: "/tests",
          },
          {
            name: testName,
            route: "/tests",
          },
          {
            name: setName,
            route: "",
            notClickable: true,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {sectionLoading && <Spinner />}

        {!sectionLoading && !sectionList?.length && (
          <Text fontSize={"lg"} fontWeight={"semibold"}>
            No section found!
          </Text>
        )}
        <Tabs
          index={tabIndex}
          onChange={handleTabsChange}
          position="relative"
          colorScheme={sikaai_colors.primary_500}
        >
          <TabList>
            {sectionList?.map(item => (
              <Tab key={item.id}>{item.name}</Tab>
            ))}
          </TabList>
          <TabIndicator
            mt="-1.5px"
            height="2px"
            bg={sikaai_colors.primary_500}
            borderRadius="1px"
          />

          <TabPanels>
            {sectionList?.map(item => (
              <TabPanel key={item.id}>
                {sectionQuestions?.map((questionItem, index) => {
                  return (
                    <Box key={questionItem.id}>
                      <Box
                        border={`1px solid ${sikaai_colors.gray_border}`}
                        my={3}
                        p={4}
                        borderRadius={"8px"}
                        bgColor={sikaai_colors.white}
                        fontWeight={600}
                        fontSize={"16px"}
                      >
                        <Flex justifyContent={"space-between"}>
                          <HStack
                            gap={3}
                            alignItems="flex-start"
                            cursor={"pointer"}
                            onClick={() => {
                              navigate(
                                `${NAVIGATION_ROUTES.QUESTION_DETAILS}`,

                                {
                                  state: {
                                    setDetails: {
                                      name: setName,
                                      id: setId,
                                    },
                                    sectionDetails: {
                                      name: item.name,
                                      id: item.id,
                                    },
                                    uniName: name,
                                    testName,
                                    parentId: questionItem.id,
                                    updateId: questionItem.id,
                                  },
                                }
                              );
                            }}
                          >
                            <Text>{index + 1}.</Text>
                            <Text noOfLines={1} pr={10}>
                              <PreviewMathText
                                text={questionItem?.question_text}
                              />
                            </Text>
                          </HStack>

                          {permissionAvailable && (
                            <Box
                              onClick={() => {
                                setUpdateId(questionItem.id.toString());
                                onOpen();
                              }}
                              cursor={"pointer"}
                            >
                              <TrashIcon />
                            </Box>
                          )}
                        </Flex>
                        {questionItem.has_child &&
                          questionItem.children?.map((child, childIndex) => (
                            <Box key={child.id}>
                              <Box
                                border={`1px solid ${sikaai_colors.gray_border}`}
                                my={3}
                                p={4}
                                borderRadius={"8px"}
                                bgColor={sikaai_colors.white}
                                fontWeight={600}
                                fontSize={"16px"}
                                display={"flex"}
                                justifyContent={"space-between"}
                              >
                                <HStack
                                  gap={2}
                                  alignItems="flex-start"
                                  cursor={"pointer"}
                                  px={3}
                                  onClick={() => {
                                    navigate(
                                      `${NAVIGATION_ROUTES.QUESTION_DETAILS}`,

                                      {
                                        state: {
                                          setDetails: {
                                            name: setName,
                                            id: setId,
                                          },
                                          sectionDetails: {
                                            name: item.name,
                                            id: item.id,
                                          },
                                          uniName: name,
                                          testName,
                                          parentId: questionItem.id,
                                          updateId: child.id,
                                        },
                                      }
                                    );
                                  }}
                                >
                                  <Text>{`${index + 1}.${
                                    childIndex + 1
                                  }.`}</Text>

                                  <Text noOfLines={1}>
                                    {child?.question_text}
                                  </Text>
                                </HStack>
                                {permissionAvailable && (
                                  <Box
                                    cursor={"pointer"}
                                    onClick={() => {
                                      setUpdateId(child.id.toString());
                                      onOpen();
                                    }}
                                  >
                                    <TrashIcon />
                                  </Box>
                                )}
                              </Box>
                            </Box>
                          ))}

                        {questionItem.has_child && permissionAvailable && (
                          <Box
                            bg={sikaai_colors.white}
                            borderRadius={"8px"}
                            p={3}
                            mt={2}
                          >
                            <Flex
                              gap={3}
                              alignItems={"center"}
                              width={"200px"}
                              cursor={"pointer"}
                              onClick={() => {
                                navigate(
                                  `${NAVIGATION_ROUTES.QUESTION_DETAILS}`,

                                  {
                                    state: {
                                      setDetails: {
                                        name: setName,
                                        id: setId,
                                      },
                                      sectionDetails: {
                                        name: item.name,
                                        id: item.id,
                                      },
                                      uniName: name,
                                      testName,
                                      parentId: questionItem.id,
                                    },
                                  }
                                );
                              }}
                            >
                              <Button variant={"round"}>
                                <AddIcon color={sikaai_colors.primary_500} />
                              </Button>
                              <Text>Add Sub Question</Text>
                            </Flex>
                          </Box>
                        )}
                      </Box>
                    </Box>
                  );
                })}
                {permissionAvailable && (
                  <Flex alignItems={"center"} gap={5}>
                    <Box
                      bg={sikaai_colors.secondary}
                      borderRadius={"8px"}
                      p={3}
                      mt={2}
                      flex={1}
                    >
                      <Flex gap={3} alignItems={"center"} width={"200px"}>
                        <Button
                          variant={"round"}
                          cursor={"pointer"}
                          onClick={() => {
                            navigate(
                              `${NAVIGATION_ROUTES.QUESTION_DETAILS}`,

                              {
                                state: {
                                  setDetails: {
                                    name: setName,
                                    id: setId,
                                  },
                                  sectionDetails: {
                                    name: item.name,
                                    id: item.id,
                                  },
                                  uniName: name,
                                  testName,
                                },
                              }
                            );
                          }}
                        >
                          <AddIcon color={sikaai_colors.primary_500} />
                        </Button>
                        <Text>Add Question</Text>
                      </Flex>
                    </Box>
                    <Text>Or</Text>
                    <Flex
                      bg={sikaai_colors.secondary}
                      flex={1}
                      alignItems={"center"}
                      gap={3}
                      p={3}
                      borderRadius={"8px"}
                      mt={2}
                    >
                      <Button variant={"round"} onClick={onModalOpen}>
                        <AddIcon color={sikaai_colors.primary_500} />
                      </Button>
                      <Text>Add Previous Questions</Text>
                    </Flex>
                  </Flex>
                )}
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </Box>
    </div>
  );
};

export default QuestionSetDetails;
