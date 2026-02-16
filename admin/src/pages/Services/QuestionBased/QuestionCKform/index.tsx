import {
  Box,
  Flex,
  FormLabel,
  Grid,
  GridItem,
  HStack,
  Image,
  SimpleGrid,
  Text,
  Tooltip,
} from "@chakra-ui/react";
import FormControl from "@sikaai/components/form/FormControl";
import { sikaai_colors } from "@sikaai/theme/color";
import { AddImageIcon } from "@sikaai/assets/svgs/index";
import { ImageCancel } from "@sikaai/assets/svgs/index";
import {
  FieldErrorsImpl,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

export interface IdefaultForm {
  parent_content: string;
  question_text: string;
  question_image_base64: FileList | null;
  answer_text1: string;
  answer_text2: string;
  answer_text3: string;
  answer_text4: string;
  answer_text5?: string;
  optionAImage: FileList | null;
  optionBImage: FileList | null;
  optionCImage: FileList | null;
  optionDImage: FileList | null;
  optionEImage?: FileList | null;
  answer: string;
  description?: string;
  image?: FileList | null;
}

interface ICKform {
  subject: string;
  course: string;
  watch: UseFormWatch<Partial<IdefaultForm>>;
  errors: FieldErrorsImpl<IdefaultForm>;
  setValue: UseFormSetValue<Partial<IdefaultForm>>;
  register: UseFormRegister<Partial<IdefaultForm>>;
}

const CKForm = ({
  watch,
  errors,
  setValue,
  register,
  course,
  subject,
}: ICKform) => {
  return (
    <>
      <Box>
        <Text fontWeight={600} fontSize={"16px"} color={sikaai_colors.primary}>
          Question :
        </Text>
        <Flex gap={3}>
          <FormControl
            control="editor"
            name={`question_text`}
            placeholder="option A"
            data={watch("question_text")}
            onChange={(data: string) => setValue("question_text", data)}
            error={
              errors?.question_text?.message ||
              errors?.question_image_base64?.message ||
              ""
            }
          />
          <Tooltip
            label="Select Image"
            placement={"top"}
            bg="white"
            border="none"
            boxShadow={"base"}
          >
            <FormLabel
              htmlFor="questionImage"
              alignSelf={"center"}
              sx={{
                "& svg": {
                  "& > circle": {
                    fill: watch("question_image_base64") ? "green" : "#E37125",
                  },
                },
              }}
            >
              <AddImageIcon />
            </FormLabel>
          </Tooltip>
        </Flex>
        <FormControl
          width="250px"
          control="file"
          register={register}
          name={"question_image_base64"}
          id="questionImage"
          display="none"
        />
      </Box>
      {watch("question_image_base64") && (
        <HStack alignItems={"top"} marginLeft={"2px"}>
          <Image
            height="55px"
            width="55px"
            src={URL.createObjectURL(
              watch("question_image_base64")?.[0] as Blob
            )}
            alt="this is image"
          />
          <Box
            onClick={() => {
              setValue("question_image_base64", null);
            }}
          >
            <ImageCancel style={{ cursor: "pointer" }} />
          </Box>
        </HStack>
      )}

      <Box>
        <Text fontWeight={600} fontSize={"16px"} color={sikaai_colors.primary}>
          Options :
        </Text>
        <SimpleGrid
          columns={{ base: 2, sm: 1, md: 2, lg: 2, xl: 2 }}
          spacing={5}
        >
          <Grid templateColumns="min-content repeat(6, 1fr)" gap={6}>
            <GridItem colSpan={1}>
              <Text color={sikaai_colors.primary} mt={2} textAlign={"right"}>
                A:
              </Text>
            </GridItem>
            <GridItem colSpan={5}>
              <FormControl
                control="editor"
                name={`answer_text1`}
                placeholder="option A"
                data={watch("answer_text1")}
                onChange={(data: string) => setValue("answer_text1", data)}
                error={
                  errors?.answer_text1?.message ||
                  errors?.optionAImage?.message ||
                  ""
                }
              />
            </GridItem>
            <GridItem colSpan={1}>
              <Tooltip
                label="Select Image"
                placement={"top"}
                bg="white"
                border="none"
                boxShadow={"base"}
              >
                <FormLabel
                  htmlFor="optionImageA"
                  alignSelf="center"
                  sx={{
                    "& svg": {
                      "& > circle": {
                        fill: watch("optionAImage") ? "green" : "#E37125",
                      },
                    },
                  }}
                >
                  <AddImageIcon />
                </FormLabel>
              </Tooltip>
              <FormControl
                width="250px"
                control="file"
                register={register}
                name={"optionAImage"}
                id="optionImageA"
                display="none"
              />
            </GridItem>
            <GridItem colSpan={6}>
              {watch("optionAImage") && (
                <HStack alignItems={"top"} marginLeft={"2px"}>
                  <Image
                    height="55px"
                    width="55px"
                    src={URL.createObjectURL(
                      watch("optionAImage")?.[0] as Blob
                    )}
                    alt="this is image"
                  />
                  <Box
                    onClick={() => {
                      setValue("optionAImage", null);
                    }}
                  >
                    <ImageCancel style={{ cursor: "pointer" }} />
                  </Box>
                </HStack>
              )}
            </GridItem>
          </Grid>
          <Grid templateColumns="min-content repeat(6, 1fr)" gap={6}>
            <GridItem colSpan={1}>
              <Text color={sikaai_colors.primary} mt={2} textAlign={"right"}>
                B:
              </Text>
            </GridItem>
            <GridItem colSpan={5}>
              <FormControl
                control="editor"
                name={`answer_text2`}
                placeholder="option B"
                data={watch("answer_text2")}
                onChange={(data: string) => setValue("answer_text2", data)}
                error={
                  errors?.answer_text2?.message ||
                  errors?.optionBImage?.message ||
                  ""
                }
              />
            </GridItem>
            <GridItem colSpan={1}>
              <Tooltip
                label="Select Image"
                placement={"top"}
                bg="white"
                border="none"
                boxShadow={"base"}
              >
                <FormLabel
                  htmlFor="optionBImage"
                  alignSelf={"center"}
                  sx={{
                    "& svg": {
                      "& > circle": {
                        fill: watch("optionBImage") ? "green" : "#E37125",
                      },
                    },
                  }}
                >
                  <AddImageIcon />
                </FormLabel>
              </Tooltip>
              <FormControl
                id="optionBImage"
                width="250px"
                control="file"
                register={register}
                name={"optionBImage"}
                display="none"
              />
            </GridItem>
            <GridItem colSpan={6}>
              {watch("optionBImage") && (
                <HStack alignItems={"top"} marginLeft={"2px"}>
                  <Image
                    height="55px"
                    width="55px"
                    src={URL.createObjectURL(
                      watch("optionBImage")?.[0] as Blob
                    )}
                    alt="this is image"
                  />
                  <Box
                    onClick={() => {
                      setValue("optionBImage", null);
                    }}
                  >
                    <ImageCancel style={{ cursor: "pointer" }} />
                  </Box>
                </HStack>
              )}
            </GridItem>
          </Grid>

          <Grid templateColumns="min-content repeat(6, 1fr)" gap={6}>
            <GridItem colSpan={1}>
              <Text color={sikaai_colors.primary} mt={2} textAlign={"right"}>
                C:
              </Text>
            </GridItem>
            <GridItem colSpan={5}>
              <FormControl
                control="editor"
                name={`answer_text3`}
                placeholder="option C"
                data={watch("answer_text3")}
                onChange={(data: string) => setValue("answer_text3", data)}
                error={
                  errors?.answer_text3?.message ||
                  errors?.optionCImage?.message ||
                  ""
                }
              />
            </GridItem>
            <GridItem colSpan={1}>
              <Tooltip
                label="Select Image"
                placement={"top"}
                bg="white"
                border="none"
                boxShadow={"base"}
              >
                <FormLabel
                  htmlFor="optionCImage"
                  alignSelf={"center"}
                  sx={{
                    "& svg": {
                      "& > circle": {
                        fill: watch("optionCImage") ? "green" : "#E37125",
                      },
                    },
                  }}
                >
                  <AddImageIcon />
                </FormLabel>
              </Tooltip>
              <FormControl
                id="optionCImage"
                width="250px"
                control="file"
                register={register}
                name={"optionCImage"}
                display="none"
              />
            </GridItem>
            <GridItem colSpan={6}>
              {watch("optionCImage") && (
                <HStack alignItems={"top"} marginLeft={"2px"}>
                  <Image
                    height="55px"
                    width="55px"
                    src={URL.createObjectURL(
                      watch("optionCImage")?.[0] as Blob
                    )}
                    alt="this is image"
                  />
                  <Box
                    onClick={() => {
                      setValue("optionCImage", null);
                    }}
                  >
                    <ImageCancel style={{ cursor: "pointer" }} />
                  </Box>
                </HStack>
              )}
            </GridItem>
          </Grid>
          <Grid templateColumns="min-content repeat(6, 1fr)" gap={6}>
            <GridItem colSpan={1} flexDirection={"row"} alignItems={"center"}>
              <Text color={sikaai_colors.primary} mt={2} textAlign={"right"}>
                D:
              </Text>
            </GridItem>
            <GridItem colSpan={5}>
              <FormControl
                control="editor"
                name={`answer_text4`}
                placeholder="option D"
                data={watch("answer_text4")}
                onChange={(data: string) => setValue("answer_text4", data)}
                error={
                  errors?.answer_text4?.message ||
                  errors?.optionDImage?.message ||
                  ""
                }
              />
            </GridItem>
            <GridItem colSpan={1} flexDirection={"row"}>
              <Tooltip
                label="Select Image"
                placement={"top"}
                bg="white"
                border="none"
                boxShadow={"base"}
              >
                <FormLabel
                  htmlFor="optionDImage"
                  alignSelf="center"
                  sx={{
                    "& svg": {
                      "& > circle": {
                        fill: watch("optionDImage") ? "green" : "#E37125",
                      },
                    },
                  }}
                >
                  <AddImageIcon />
                </FormLabel>
              </Tooltip>
              <FormControl
                id="optionDImage"
                width="250px"
                control="file"
                register={register}
                name={"optionDImage"}
                display="none"
              />
            </GridItem>
            <GridItem colSpan={6}>
              {watch("optionDImage") && (
                <HStack alignItems={"top"} marginLeft={"2px"}>
                  <Image
                    height="55px"
                    width="55px"
                    src={URL.createObjectURL(
                      watch("optionDImage")?.[0] as Blob
                    )}
                    alt="this is image"
                  />
                  <Box
                    onClick={() => {
                      setValue("optionDImage", null);
                    }}
                  >
                    <ImageCancel style={{ cursor: "pointer" }} />
                  </Box>
                </HStack>
              )}
            </GridItem>
          </Grid>
          {course === "KUUMAT" && (
            <Grid templateColumns="min-content repeat(6, 1fr)" gap={6}>
              <GridItem colSpan={1} flexDirection={"row"} alignItems={"center"}>
                <Text color={sikaai_colors.primary} mt={2} textAlign={"right"}>
                  E:
                </Text>
              </GridItem>
              <GridItem colSpan={5}>
                <FormControl
                  control="editor"
                  name={`answer_text5`}
                  placeholder="option E"
                  data={watch("answer_text5")}
                  onChange={(data: string) => setValue("answer_text5", data)}
                  error={
                    errors?.answer_text5?.message ||
                    errors?.optionEImage?.message ||
                    ""
                  }
                />
              </GridItem>
              <GridItem colSpan={1} flexDirection={"row"}>
                <Tooltip
                  label="Select Image"
                  placement={"top"}
                  bg="white"
                  border="none"
                  boxShadow={"base"}
                >
                  <FormLabel
                    htmlFor="optionEImage"
                    alignSelf="center"
                    sx={{
                      "& svg": {
                        "& > circle": {
                          fill: watch("optionEImage") ? "green" : "#E37125",
                        },
                      },
                    }}
                  >
                    <AddImageIcon />
                  </FormLabel>
                </Tooltip>
                <FormControl
                  id="optionEImage"
                  width="250px"
                  control="file"
                  register={register}
                  name={"optionEImage"}
                  display="none"
                />
              </GridItem>
              <GridItem colSpan={6}>
                {watch("optionEImage") && (
                  <HStack alignItems={"top"} marginLeft={"2px"}>
                    <Image
                      height="55px"
                      width="55px"
                      src={URL.createObjectURL(
                        watch("optionEImage")?.[0] as Blob
                      )}
                      alt="this is image"
                    />
                    <Box
                      onClick={() => {
                        setValue("optionEImage", null);
                      }}
                    >
                      <ImageCancel style={{ cursor: "pointer" }} />
                    </Box>
                  </HStack>
                )}
              </GridItem>
            </Grid>
          )}
        </SimpleGrid>
      </Box>
      <Box>
        <Flex gap={6}>
          <Text
            fontWeight={600}
            fontSize={"16px"}
            color={sikaai_colors.primary}
            whiteSpace={"nowrap"}
          >
            Choose the correct Answer :
          </Text>
          <FormControl
            control="radio"
            options={[
              {
                label: "A",
                value: "A",
              },
              {
                label: "B",
                value: "B",
              },
              {
                label: "C",
                value: "C",
              },
              {
                label: "D",
                value: "D",
              },
              ...(course === "KUUMAT"
                ? [
                    {
                      label: "E",
                      value: "E",
                    },
                  ]
                : []),
            ]}
            register={register}
            name={`answer`}
            error={errors?.answer?.message || ""}
          />
        </Flex>
      </Box>

      {subject !== "General%20Awareness" && (
        <>
          <Text
            fontWeight={600}
            fontSize={"16px"}
            color={sikaai_colors.primary}
          >
            Solution :
          </Text>
          <HStack justifyContent={"space-around"} gap={3} wrap={"nowrap"}>
            <FormControl
              control="editor"
              name={`description`}
              placeholder="Description"
              data={watch("description")}
              onChange={(data: string) => setValue("description", data)}
              error={
                errors?.description?.message || errors?.image?.message || ""
              }
            />

            <Box width={"6.5%"}>
              <Tooltip
                label="Select Image"
                placement={"top"}
                bg="white"
                border="none"
                boxShadow={"base"}
              >
                <FormLabel
                  htmlFor="image"
                  style={{ alignSelf: "center" }}
                  sx={{
                    "& svg": {
                      "& > circle": {
                        fill: watch("image") ? "green" : "#E37125",
                      },
                    },
                  }}
                >
                  <AddImageIcon />
                </FormLabel>
              </Tooltip>
              <FormControl
                id="image"
                control="file"
                register={register}
                name={"image"}
                display="none"
              />
            </Box>
          </HStack>
          {watch("image") && (
            <HStack alignItems={"top"} marginLeft={"2px"}>
              <Image
                height="55px"
                width="55px"
                src={URL.createObjectURL(
                  watch("image")?.[0] as unknown as Blob
                )}
                alt="this is image"
              />
              <Box
                onClick={() => {
                  setValue("image", null);
                  // reset({
                  //   ...watch(),
                  //   image: null as FileList | null,
                  // });
                }}
              >
                <ImageCancel style={{ cursor: "pointer" }} />
              </Box>
            </HStack>
          )}
        </>
      )}
    </>
  );
};

export default CKForm;
