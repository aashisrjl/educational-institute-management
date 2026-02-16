import { AddIcon } from "@chakra-ui/icons";
import { Box, Button, Flex, HStack, Text } from "@chakra-ui/react";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useDownloadExcelTemplate,
  useGetQuestionSetById,
} from "@sikaai/service/sikaai-question";
import { sikaai_colors } from "@sikaai/theme/color";
import { useNavigate, useParams } from "react-router-dom";
import parse from "html-react-parser";
import Spinner from "@sikaai/components/spinner";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import BulkUpload from "@sikaai/components/bulkUpload";
import { ExcelDownloadIcon } from "@sikaai/assets/svgs";
import { groupQuestions } from "@sikaai/utils/GroupData";

function ViewQuestion() {
  // Breadcrumb navigation data
  const {
    service = "",
    serviceId = "",
    course = "",
    courseId = "",
    subject = "",
    subjectId = "",
    questionSet = "",
    questionSetId = "",
  } = useParams();

  const encodedService = encodeURIComponent(service);
  const encodedCourse = encodeURIComponent(course);
  const encodedSubject = encodeURIComponent(subject);
  const encodedQuestionSet = encodeURIComponent(questionSet);

  // Breadcrumb navigation data

  const { mutateAsync: downloadExcelTemplate, isLoading } =
    useDownloadExcelTemplate();

  const onDownloadExcelTemplate = async () => {
    await downloadExcelTemplate().then((res: any) => {
      window.open(res.data?.data?.[0]?.csv_file);
    });
  };

  const navigate = useNavigate();

  // react queries
  const { data, isFetching } = useGetQuestionSetById({
    id: questionSetId,
  });
  // react queries end

  if (isFetching) {
    return <Spinner />;
  }

  if (!data) {
    return <> no questions found</>;
  }

  const groupdata = groupQuestions(data?.question);

  return (
    <>
      <BreadCrumb
        title={{
          name: "Admission Test",
          route: `${NAVIGATION_ROUTES.ADMISSION_TEST}`,
        }}
        items={[
          {
            name: subject,
            route: `${NAVIGATION_ROUTES.QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}`,
          },
          {
            name: questionSet,
            route: "",
          },
        ]}
      />
      <Flex gap={3} mb={4}>
        <BulkUpload subject_set_id={questionSetId} />
        <Button
          leftIcon={<ExcelDownloadIcon />}
          variant={"primaryOutline"}
          onClick={onDownloadExcelTemplate}
          size={"md"}
          isLoading={isLoading}
        >
          Excel Template
        </Button>
      </Flex>
      {groupdata &&
        groupdata?.map((item, index) => {
          return (
            <>
              {item[0]?.parent?.parent_content && (
                <Box
                  border={`1px solid ${sikaai_colors.gray_border}`}
                  my={3}
                  p={4}
                  borderRadius={"8px"}
                  bgColor={sikaai_colors.white}
                  color={sikaai_colors.primary}
                  fontWeight={600}
                  fontSize={"16px"}
                >
                  <HStack gap={3} alignItems="flex-start">
                    <Text>{index + 1}.</Text>
                    <Text>
                      {encodedSubject === "Quantitative%20Analysis"
                        ? item[0]?.parent?.parent_content
                        : parse(item[0]?.parent?.parent_content)}
                    </Text>
                  </HStack>
                </Box>
              )}

              {item?.map((questionDetails: any, itemIndex: number) => {
                return (
                  <>
                    <Box
                      border={`1px solid ${sikaai_colors.gray_border}`}
                      m={3}
                      p={4}
                      borderRadius={"8px"}
                      bgColor={sikaai_colors.white}
                      color={sikaai_colors.primary}
                      fontWeight={600}
                      fontSize={"16px"}
                      onClick={() => {
                        navigate(
                          `${NAVIGATION_ROUTES.VIEW_QUESTION}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}/${encodedQuestionSet}/${questionSetId}/question/${questionDetails.id}`
                        );
                      }}
                      sx={{
                        "&:hover": {
                          cursor: "pointer",
                        },
                      }}
                    >
                      {item[0]?.parent ? (
                        <HStack alignItems="flex-start">
                          <Text>{`${index + 1}.${itemIndex + 1}.`}</Text>
                          <Text>{parse(questionDetails?.question_text)}</Text>
                        </HStack>
                      ) : (
                        <HStack alignItems="flex-start">
                          <Text>{`${index + 1}.`}</Text>
                          <Text>{parse(questionDetails?.question_text)}</Text>
                        </HStack>
                      )}
                    </Box>
                  </>
                );
              })}
              {item[0]?.parent && (
                <Box
                  bg={sikaai_colors.white}
                  borderRadius={"8px"}
                  p={3}
                  mt={3}
                  mx={3}
                >
                  <Flex
                    gap={3}
                    alignItems={"center"}
                    onClick={() => {
                      const parentId = item[0].parent?.id;
                      navigate(
                        `${NAVIGATION_ROUTES.CREATE_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${subject}/${subjectId}/${questionSet}/${questionSetId}?parentId=${parentId}`
                      );
                    }}
                  >
                    <Button variant={"round"}>
                      <AddIcon />
                    </Button>
                    <Text>Add Sub Question</Text>
                  </Flex>
                </Box>
              )}
            </>
          );
        })}

      {(encodedCourse == "CMAT" && data.question.length >= 25) ||
      (encodedCourse == "KUUMAT" &&
        encodedSubject == "Quantitative%20Ability" &&
        data.question.length >= 40) ||
      (encodedCourse == "KUUMAT" &&
        encodedSubject == "Verbal%20Ability" &&
        data.question.length >= 60) ? (
        ""
      ) : (
        <Box bg={sikaai_colors.white} borderRadius={"8px"} p={3} mt={2}>
          <Flex
            gap={3}
            alignItems={"center"}
            onClick={() => {
              navigate(
                `${NAVIGATION_ROUTES.CREATE_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${subject}/${subjectId}/${questionSet}/${questionSetId}`
              );
            }}
          >
            <Button variant={"round"}>
              <AddIcon />
            </Button>
            <Text>Add Question</Text>
          </Flex>
        </Box>
      )}
    </>
  );
}

export default ViewQuestion;
