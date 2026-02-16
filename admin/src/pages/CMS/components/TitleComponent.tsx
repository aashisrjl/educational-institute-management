import { Box, Button, Text } from "@chakra-ui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import FormControl from "@sikaai/components/form/FormControl";
import { useInitData } from "@sikaai/context/index";
import {
  useGetSiteContent,
  useUpdateSiteTitle,
} from "@sikaai/service/service-header";
import { sikaai_colors } from "@sikaai/theme/color";
import { isPermissionAvailable } from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";

interface ITitleInfo {
  type: string;
  id: string;
  code: string;
  heading: string;
}

const initialValue = {
  site_title: "",
  site_content: "",
};

const validationSchema = Yup.object({
  site_title: Yup.string()
    .required("Site Title is required.")
    .max(500, "Sub title cannot exceed more than 500 characters"),
});

export const TitleComponent = ({ heading, code, id, type }: ITitleInfo) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });
  const { data } = useGetSiteContent({ header_type: code, id, type });
  const { mutateAsync, isLoading } = useUpdateSiteTitle({ id, type });

  const initData = useInitData();

  const isDisabled = isPermissionAvailable({
    data: initData?.data?.permissions[cmsPermissions[type]],
    permission: "update",
  })
    ? false
    : true;

  const onSubmit = async (data: typeof initialValue) => {
    try {
      await mutateAsync({
        data,
        info: {
          header_type: code,
          id,
          type,
        },
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (data) {
      reset({
        site_content: data.site_content,
        site_title: data.site_title,
      });
    }
  }, [data]);

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box display={"flex"} flexDirection={"column"} gap={4}>
          <Text
            color={sikaai_colors.primary_500}
            fontSize={"lg"}
            fontWeight={"bold"}
          >
            {heading}
          </Text>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"site_title"}
            placeholder={"Enter Subtitle"}
            label={"Site Sub Title"}
            isDisabled={isDisabled}
            isRequired
            borderRadius="6px"
            error={errors.site_title?.message || ""}
          />
          <FormControl
            control={"textArea"}
            size="md"
            register={register}
            name={"site_content"}
            placeholder={"Enter Site Description"}
            label={"Site Description"}
            isRequired
            borderRadius="6px"
            isDisabled={isDisabled}
          />
        </Box>
        <Button
          type="submit"
          isLoading={isLoading}
          mt={2}
          isDisabled={isDisabled}
        >
          Update
        </Button>
      </form>
    </div>
  );
};
