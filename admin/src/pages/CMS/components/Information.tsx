import { Box, Flex, Grid, Text, VStack } from "@chakra-ui/layout";
import { Button } from "@chakra-ui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import FormControl from "@sikaai/components/form/FormControl";
import {
  useGetAboutInfo,
  useUpdateAboutInfo,
} from "@sikaai/service/service-aboutUs";
import { sikaai_colors } from "@sikaai/theme/color";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";
import { getTypeId } from "@sikaai/utils/string";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import * as Yup from "yup";
import { TitleComponent } from "./TitleComponent";
import { useInitData } from "@sikaai/context/index";
import { isPermissionAvailable } from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  message: "",
  image: "",
  base64_image: "",
  designation: "",
  message_title: "",
  message_sub_title: "",
  message_by: "",
};

const validationSchema = Yup.object({
  image: Yup.mixed()
    .required("This field is required")
    .test("required", "This field is required", file => !!file),
  message: Yup.string()
    .required("This field is required.")
    .max(500, "Message cannot exceed 500 characters"),
});

export const Information = ({ code }: { code: string }) => {
  const {
    register,
    reset,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });
  const [acceptedFiles, setAcceptedFiles] = useState<Blob[]>([]);
  const location = useLocation();
  const { id, type } = getTypeId(location.pathname);

  const initData = useInitData();
  const isDisabled = isPermissionAvailable({
    data: initData?.data?.permissions[cmsPermissions[type]],
    permission: "update",
  })
    ? false
    : true;

  const { data } = useGetAboutInfo({ id, type });
  const { mutateAsync, isLoading } = useUpdateAboutInfo();

  const handleUpdate = async (data: typeof initialValue) => {
    try {
      const refineData: Partial<typeof initialValue> = { ...data };
      if (acceptedFiles.length) {
        refineData.base64_image = await convertToBase64(
          acceptedFiles[0] as File
        );
      } else {
        delete refineData.base64_image;
        delete refineData.image;
      }

      await mutateAsync({
        id,
        type,
        data: { ...refineData },
      });
      setAcceptedFiles([]);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (data) {
      reset({
        designation: data.designation,
        image: data.image,
        message: data.message,
        message_by: data.message_by,
        message_sub_title: data.message_sub_title,
        message_title: data.message_title,
      });
    }
  }, [data]);

  return (
    <div>
      <TitleComponent code={code} id={id} type={type} heading="About Us" />
      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Message from Principal
        </Text>
        <form onSubmit={handleSubmit(handleUpdate)}>
          <VStack gap={2}>
            <Box>
              <Text my={2} fontWeight={500} fontSize={"18px"}>
                Principal Image
              </Text>
              <Grid templateColumns="repeat(3, 1fr)">
                <FormControl
                  control={"image"}
                  formControl={control}
                  name={"image"}
                  setImage={setAcceptedFiles}
                  error={errors?.image?.message || ""}
                  imagePreview={watch("image")}
                  accept={{
                    "image/png": [".png", ".jpeg", ".jpg"],
                  }}
                  hasCropper={true}
                  aspectRatio={2 / 3}
                  isDisabled={isDisabled}
                />
              </Grid>
            </Box>
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"message_title"}
              placeholder={"Enter Site Title"}
              label={"Site Title"}
              isRequired
              borderRadius="6px"
              isDisabled={isDisabled}
            />
            <Flex gap={4} width={"100%"}>
              <FormControl
                control={"input"}
                size="md"
                register={register}
                name={"message_by"}
                placeholder={"Enter Name"}
                label={"Name"}
                isRequired
                borderRadius="6px"
                isDisabled={isDisabled}
              />
              <FormControl
                control={"input"}
                size="md"
                register={register}
                name={"designation"}
                placeholder={"Enter Designation"}
                label={"Designation"}
                isRequired
                borderRadius="6px"
                isDisabled={isDisabled}
              />
            </Flex>
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"message_sub_title"}
              placeholder={"Enter Subtitle"}
              label={"Site Sub Title"}
              isRequired
              borderRadius="6px"
              isDisabled={isDisabled}
            />
            <FormControl
              control={"textArea"}
              size="md"
              register={register}
              name={"message"}
              placeholder={"Enter Site Description"}
              label={"Site Description"}
              isRequired
              borderRadius="6px"
              error={errors.message?.message || ""}
              isDisabled={isDisabled}
            />
          </VStack>
          <Button
            mt={5}
            type="submit"
            isLoading={isLoading}
            isDisabled={isDisabled}
          >
            Update
          </Button>
        </form>
      </Box>
    </div>
  );
};
