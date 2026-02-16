import { Box, Flex, Text } from "@chakra-ui/react";
import { ExcelDownloadIcon, NoDataIcon } from "@sikaai/assets/svgs";
import BulkUpload from "@sikaai/components/bulkUpload";
import { useDownloadExcelTemplate } from "@sikaai/service/sikaai-question";
import { sikaai_colors } from "@sikaai/theme/color";

const NoQuestions = ({ questionSetId }: { questionSetId: string }) => {
  // TODO loader
  // incase there is no question created yet
  const { mutateAsync: downloadExcelTemplate } = useDownloadExcelTemplate();
  const onDownloadExcelTemplate = async () => {
    await downloadExcelTemplate().then((res: any) => {
      window.open(res.data?.data?.[0]?.csv_file);
    });
  };
  return (
    <>
      <Flex gap={2} onClick={onDownloadExcelTemplate}>
        <ExcelDownloadIcon />
        <Text color={sikaai_colors.primary} fontWeight={600}>
          Excel Template
        </Text>
      </Flex>
      <BulkUpload subject_set_id={questionSetId} />
      <Box bgColor={sikaai_colors.white}>
        <NoDataIcon />
      </Box>
    </>
  );
};

export default NoQuestions;
