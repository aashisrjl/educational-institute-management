import { Box, Text, Flex } from "@chakra-ui/layout";
import { Button } from "@chakra-ui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import FormControl from "@sikaai/components/form/FormControl";
import { useInitData } from "@sikaai/context/index";
import {
  useGetCourseInfoCMS,
  useUpdateCourseInfo,
} from "@sikaai/service/service-jobprospect";
import { sikaai_colors } from "@sikaai/theme/color";
import { isPermissionAvailable } from "@sikaai/utils/constant";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import * as Yup from "yup";

const initialValue = {
  title: "",
  description: "",
};

const validationSchema = Yup.object({
  title: Yup.string()
    .required("Site Title is required.")
    .max(500, "Title cannot exceed more than 500 characters"),
});

export const CourseCriteria = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });

  const { course_id } = useParams();

  const { data } = useGetCourseInfoCMS({
    code: "criteria",
    id: course_id ?? "",
  });
  const { mutateAsync, isLoading } = useUpdateCourseInfo();

  const handleUpdate = async (data: typeof initialValue) => {
    try {
      await mutateAsync({
        code: "criteria",
        id: course_id ?? "",
        data,
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (data) {
      reset({
        description: data.description,
        title: data.title,
      });
    }
  }, [data]);

  const initData = useInitData();

  const isDisabled = isPermissionAvailable({
    data: initData?.data?.permissions["course_cms"],
    permission: "update",
  })
    ? false
    : true;

  return (
    <div>
      <form onSubmit={handleSubmit(handleUpdate)}>
        <Box display={"flex"} flexDirection={"column"} gap={4}>
          <Text
            color={sikaai_colors.primary_500}
            fontSize={"lg"}
            fontWeight={"bold"}
          >
            Criteria
          </Text>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"title"}
            placeholder={"Enter Site Sub Title"}
            label={"Site Sub Title"}
            isRequired
            borderRadius="6px"
            error={errors.title?.message || ""}
            isDisabled={isDisabled}
          />

          <FormControl
            control={"textArea"}
            size="md"
            register={register}
            name={"description"}
            placeholder={"Enter Site Description"}
            label={"Site Description"}
            isRequired
            borderRadius="6px"
            isDisabled={isDisabled}
          />
        </Box>
        <Flex justifyContent={"start"}>
          <Button
            mt={4}
            type="submit"
            isLoading={isLoading}
            isDisabled={isDisabled}
          >
            Update
          </Button>
        </Flex>
      </form>
    </div>
  );
};
