import { Box, Button } from "@chakra-ui/react";
import { useGetStudentList } from "@sikaai/service/service-students";
import { sikaai_colors } from "@sikaai/theme/color";
import { useState } from "react";
import { CSVLink } from "react-csv";

const ExportUsers = ({ count }: { count?: number }) => {
  const [csvData, setCsvData] = useState([]);
  const { data: studentData, isLoading } = useGetStudentList({
    page_size: count ?? 20000,
    page: 1,
    search: "",
  });

  const onCsvDownload = () => {
    if (studentData) {
      setCsvData(
        studentData?.results?.map((item: any, index) => ({
          sn: index + 1,
          ...item,
        })) as any
      );
    }
  };
  const headers = [
    {
      label: "S.N.",
      key: "sn",
    },
    {
      label: "Full name",
      key: "full_name",
    },
    {
      label: "Email",
      key: "email",
    },
    {
      label: "Address",
      key: "address",
    },
    {
      label: "Previous Institution",
      key: "previous_institution",
    },
    {
      label: "Phone Number",
      key: "phone_number",
    },
  ];

  return (
    <Box
      bgColor={sikaai_colors.white}
      p={4}
      borderRadius={"8px"}
      display={"flex"}
      justifyContent={"end"}
    >
      {!isLoading && (
        <Button
          as={CSVLink}
          variant={"outline"}
          onClick={onCsvDownload}
          data={csvData}
          headers={headers}
          className="downloadbtn"
          filename={new Date().toDateString() + " Userdata.csv"}
        >
          {" "}
          Export to CSV{" "}
        </Button>
      )}
    </Box>
  );
};

export default ExportUsers;
