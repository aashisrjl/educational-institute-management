import {
  Box,
  Button,
  Flex,
  Image,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { sikaai_colors } from "@sikaai/theme/color";
import { SikaaiLoginIcon } from "@sikaai/assets/svgs";
import FormControl from "@sikaai/components/form/FormControl";
import { LoginDetails, useLoginMutation } from "@sikaai/service/sikaai-auth";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import TokenService from "@sikaai/service/service-token";
import { useQueryClient } from "react-query";
import { useEffect } from "react";
import { images } from "@sikaai/assets/images";

const defaultValues: LoginDetails = {
  email: "",
  password: "",
};

const schema = yup.object().shape({
  email: yup
    .string()
    .email("Must be a valid email.")
    .required("Email is required.")
    .test("is-com", "Must be a valid email.", value => value?.endsWith(".com")),
  password: yup.string().required("Password is required."),
});

const Login = () => {
  const queryClient = useQueryClient();
  useEffect(() => {
    queryClient.clear();
    TokenService.clearToken();
  }, []);

  const { isOpen: isVisible, onToggle: onToggleVisibility } = useDisclosure();
  const { mutateAsync: initLogin, isLoading } = useLoginMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: defaultValues,
    resolver: yupResolver(schema),
  });

  const onSubmitHandler = async (loginDetails: LoginDetails) => {
    await initLogin(loginDetails);

    reset(defaultValues);
  };

  return (
    <Box
      height={"100vh"}
      display="flex"
      justifyContent={"center"}
      alignItems="center"
    >
      <Flex w={"100rem"} flexDirection={{ base: "column-reverse", md: "row" }}>
        <Flex
          flex={1}
          flexDirection={"column"}
          gap={4}
          ml={{ base: "2rem", lg: "3rem", xl: "6rem" }}
          mr={{ base: "2rem", lg: "3rem", xl: "20rem" }}
          py={"2rem"}
        >
          <Box>
            <Image src={images.logo} height={20} />
            <Flex mt={6}>
              <Text
                fontSize={"20px"}
                color={sikaai_colors.black}
                fontWeight={400}
              >
                {"Welcome to"}&nbsp;
              </Text>
              <Text
                fontSize={"20px"}
                color={sikaai_colors.primary}
                mb={1}
                fontWeight={400}
              >
                {"Saral Pathshala"}
              </Text>
            </Flex>
            <Text fontSize={"32px"} fontWeight={600} mb={1}>
              {"Sign in"}
            </Text>

            <form onSubmit={handleSubmit(onSubmitHandler)}>
              <VStack pt={6} spacing={8}>
                <FormControl
                  control="input"
                  size="lg"
                  type="email"
                  register={register}
                  placeholder={"Email"}
                  label="Enter Your Email"
                  name="email"
                  error={errors?.email?.message ?? ""}
                  isRequired
                />
                <FormControl
                  control="password"
                  register={register}
                  size="lg"
                  isVisible={isVisible}
                  onToggleVisibility={onToggleVisibility}
                  name="password"
                  placeholder={"Password"}
                  label="Enter Your Password"
                  error={errors?.password?.message ?? ""}
                  isRequired
                />

                <Button
                  type="submit"
                  variant="primaryLarge"
                  size="lg_fit"
                  isLoading={isLoading}
                >
                  {"Sign in"}
                </Button>
              </VStack>
            </form>
          </Box>
        </Flex>

        <Box flex={1}>
          <Flex direction={"column"} color={sikaai_colors.white}>
            <SikaaiLoginIcon style={{ width: "100%", height: "auto" }} />
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
};

export default Login;
