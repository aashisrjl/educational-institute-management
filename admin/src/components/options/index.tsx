import { FormLabel, Grid, GridItem, Tooltip, Text } from "@chakra-ui/react";
import { AddImageIcon } from "@sikaai/assets/svgs";
import { sikaai_colors } from "@sikaai/theme/color";
import FormControl from "../form/FormControl";
import ImageWithCancelButton from "../ImageIcon/RemoveImageIcon";

const Options = ({
  isSecondComponent,
  text,
  value,
  errorMessage,
  setValue,
  name,
  placeholder,
  register,

  //   options
  optionImageId,
  optionValue,
  optionName,
  imgSrc,
}: {
  isSecondComponent?: boolean;
  text: string;
  // value: UseFormWatch;
  value: any;
  errorMessage: string;
  setValue: any;
  name: string;
  placeholder: string;
  register: any;
  optionImageId: string;
  optionValue: any;
  optionName: string;
  imgSrc: string;
}) => {
  return (
    <Grid templateColumns="min-content repeat(6, 1fr)" gap={6}>
      <GridItem colSpan={!isSecondComponent ? 1 : 6}>
        <Text
          color={sikaai_colors.primary}
          mt={2}
          fontWeight={600}
          fontSize={"16px"}
        >
          {text}:
        </Text>
      </GridItem>
      <GridItem colSpan={!isSecondComponent ? 5 : 6}>
        <FormControl
          control="editor"
          name={name}
          placeholder={placeholder}
          data={value ?? ""}
          onChange={(data: string) => setValue(name, data)}
          error={errorMessage}
        />
      </GridItem>
      <GridItem colSpan={1}>
        <Tooltip
          label="Select Image"
          placement="top"
          bg="white"
          border="none"
          boxShadow="base"
        >
          <FormLabel
            htmlFor={optionImageId}
            alignSelf="center"
            sx={{
              "& svg": {
                "& > circle": {
                  fill: optionValue ? "green" : "#E37125",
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
          name={optionName}
          id={optionImageId}
          display="none"
        />
      </GridItem>
      <GridItem colSpan={!isSecondComponent ? 5 : 6}>
        <ImageWithCancelButton
          image={optionValue}
          imageSrc={imgSrc}
          onImageRemove={() => setValue(optionName, null)}
        />
      </GridItem>
    </Grid>
  );
};
export default Options;
