import { Flex } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import QuestionUploadForm from "./QuestionUploadForm";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";

function QuestionUpload() {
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

  // Breadcrumb navigation data

  // const { mutateAsync: downloadExcelTemplate, isLoading } =
  //   useDownloadExcelTemplate();

  // const onDownloadExcelTemplate = async () => {
  //   await downloadExcelTemplate().then((res: any) => {
  //     window.open(res.data?.data?.[0]?.csv_file);
  //     //   const downloadLink = document.createElement("a");
  //     //   downloadLink.href = res.data?.data?.[0]?.csv_file;
  //     //   downloadLink.style.display = "none";
  //     //   document.body.appendChild(downloadLink);
  //     //   downloadLink.click();
  //     //   document.body.removeChild(downloadLink);
  //   });
  //   // await downloadExcelTemplate().then((response: any) => {
  //   //   const url = response.data?.data?.[0]?.csv_file;
  //   //   const link = document.createElement("a");
  //   //   link.href = url;
  //   //   link.setAttribute("download", "QuestionTemplateSikaai.csv");
  //   //   document.body.appendChild(link);
  //   //   link.click();
  //   //   document.body.removeChild(link);
  //   // });
  // };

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
            route: `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}/${questionSet}/${questionSetId}`,
          },
        ]}
      />
      <Flex direction={"column"} gap={3}>
        <QuestionUploadForm />
      </Flex>
    </>
  );
}

export default QuestionUpload;
