import { Box, HStack, Text } from "@chakra-ui/react";
import { IFormResponse } from "@sikaai/service/sikaai-form";
import { sikaai_colors } from "@sikaai/theme/color";

interface IField {
  label: string;
  key: keyof IFormResponse;
}

const fields: IField[] = [
  { label: "Full Name:", key: "full_name" },
  { label: "Email:", key: "email" },
  { label: "Address:", key: "address" },
  { label: "Phone Number:", key: "phone_number" },
  { label: "College:", key: "college" },
];

export const getUserDetails = ({ data }: { data: IFormResponse }) => {
  return (
    <>
      {fields.map((field: IField) => {
        return (
          <HStack key={field.key} gap={2}>
            <Text fontWeight={600} fontSize={"16px"}>
              {field.label}
            </Text>
            <Text fontSize={"16px"}>{data?.[field.key]}</Text>
          </HStack>
        );
      })}
      <Box border="1px" borderColor={sikaai_colors.gray} p={2}>
        <Text fontSize={"16px"}>{data?.content}</Text>
      </Box>
    </>
  );
};
