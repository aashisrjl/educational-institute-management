import {
  Button,
  Divider,
  Flex,
  Grid,
  GridItem,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import {
  EditIcon,
  EmailIcon,
  LocationIcon,
  PhoneIcon,
} from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useGetContact,
  useGetMapLocation,
  usePostMapLocation,
  useUpdateContact,
} from "@sikaai/service/service-contactUs";
import { sikaai_colors } from "@sikaai/theme/color";
import { useForm } from "react-hook-form";
import MapComponent from "./MapComponent";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import { useEffect } from "react";
import httpStatus from "http-status";

const defaultValues = {
  address: "",
  phone: "",
  mail: "",
};

const latLongDefaultValues = {
  latitude: "",
  longitude: "",
};

const ContactUs = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const schema = Yup.object({
    latitude: Yup.number().typeError("must be a number"),
    longitude: Yup.number().typeError("must be a number"),
  });

  const { register, handleSubmit, setValue } = useForm<typeof defaultValues>();

  const {
    register: latLongRegister,
    handleSubmit: latLongHandleSubmit,
    reset: latLongReset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: latLongDefaultValues,
    resolver: yupResolver(schema),
  });

  const {
    data: locationData = {
      longitude: "27.70122",
      latitude: "85.32266",
    },
  } = useGetMapLocation();
  const { mutateAsync: mutateLatLong, isLoading: isLatLongLoading } =
    usePostMapLocation();
  const { mutateAsync: updateContact } = useUpdateContact();

  const { data: contactDetails } = useGetContact();
  console.log(locationData);

  const onLatLongSubmitHandler = async (data: typeof latLongDefaultValues) => {
    try {
      await mutateLatLong(data);
      latLongReset(latLongDefaultValues);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    setValue("address", contactDetails?.[0].description ?? "");
    setValue("phone", contactDetails?.[1].description ?? "");
    setValue("mail", contactDetails?.[2].description ?? "");
    // latLongReset({
    //   latitude:
    // })
  }, [contactDetails]);

  const onSubmitHandler = async (data: typeof defaultValues) => {
    const requestBody = {
      contact_us_list: [
        {
          id: contactDetails?.find(item => item.heading === "string")?.id ?? 0,
          description: data.address,
        },
        {
          id:
            contactDetails?.find(item => item.heading === "Phone No")?.id ?? 0,
          description: data.phone,
        },
        {
          id: contactDetails?.find(item => item.heading === "Mail")?.id ?? 0,
          description: data.mail,
        },
      ],
    };
    const response = await updateContact(requestBody);

    if (response?.status === httpStatus.OK) {
      onClose();
    }
  };
  return (
    <>
      <BreadCrumb
        title={{ name: "Contact Us", route: `${NAVIGATION_ROUTES.CONTACT_US}` }}
        items={[]}
      />
      <Grid
        templateColumns={"repeat(2, 1fr)"}
        background={sikaai_colors.white}
        p={6}
        gap={5}
      >
        <GridItem>
          {locationData &&
            locationData?.latitude &&
            locationData?.longitude && (
              <MapComponent
                latitude={parseFloat(locationData?.latitude)}
                longitude={parseFloat(locationData?.longitude)}
              />
            )}
        </GridItem>
        <GridItem>
          <>
            <form
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
                padding: "10px",
              }}
              onSubmit={latLongHandleSubmit(onLatLongSubmitHandler)}
            >
              <Flex>
                <LocationIcon />
                <Text ml={4}>
                  Locate your address through Longitude and Latitude
                </Text>
              </Flex>
              <FormControl
                control="input"
                size="lg"
                register={latLongRegister}
                name="longitude"
                label={"Longitude"}
                placeholder={"Longitude"}
                error={errors?.longitude?.message ?? ""}
              />
              <FormControl
                control="input"
                size="lg"
                register={latLongRegister}
                name="latitude"
                label={"Latitude"}
                placeholder={"Latitude"}
                error={errors?.latitude?.message ?? ""}
              />

              <Flex justify={"flex-start"} gap={5}>
                <Button
                  variant="primary"
                  type="submit"
                  isLoading={isLatLongLoading}
                >
                  Save
                </Button>
                <Button variant="reset" onClick={() => latLongReset()}>
                  Clear
                </Button>
              </Flex>
            </form>

            <Divider />
            <Flex flexDirection={"column"} ml={4} gap={3}>
              <Flex justifyContent={"space-between"} mt={6}>
                <Text fontWeight={"bold"}>Discover Us</Text>
                <EditIcon onClick={onOpen} cursor={"pointer"} />
              </Flex>

              {contactDetails?.map((item, index) => {
                return (
                  <>
                    <Flex gap={4}>
                      {index === 0 ? (
                        <LocationIcon />
                      ) : index === 1 ? (
                        <PhoneIcon />
                      ) : (
                        <EmailIcon />
                      )}
                      <Text color={sikaai_colors.primary} fontWeight={"bold"}>
                        {item.heading}
                      </Text>
                    </Flex>
                    <Text>{item.description}</Text>
                  </>
                );
              })}
            </Flex>
          </>
        </GridItem>
      </Grid>

      <ModalForm
        isModalOpen={isOpen}
        title={"Edit Contact"}
        closeModal={onClose}
        submitButtonText={"Update"}
        resetButttonText={"Cancel"}
        submitHandler={handleSubmit(onSubmitHandler)}
      >
        <FormControl
          control="input"
          size="lg"
          register={register}
          name="address"
          label={"Address"}
          placeholder={"Enter the Address"}
        />
        <FormControl
          control="input"
          size="lg"
          register={register}
          name="phone"
          label={"Phone Number"}
          placeholder={"Enter the Phone No."}
        />
        <FormControl
          control="input"
          size="lg"
          register={register}
          name="mail"
          label={"Mail"}
          placeholder={"Enter the Mail"}
        />
      </ModalForm>
    </>
  );
};

export default ContactUs;
