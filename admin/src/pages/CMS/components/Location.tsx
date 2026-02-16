import { TitleComponent } from "./TitleComponent";
import { useLocation } from "react-router-dom";
import { getTypeId } from "@sikaai/utils/string";
import MapComponentLeaflet from "./Maps";
import { useEffect, useState } from "react";
import { LatLng, LatLngExpression } from "leaflet";
import { useForm } from "react-hook-form";
import {
  useGetSingleSchool,
  useUpdateSingleSchool,
} from "@sikaai/service/service-school";
import FormControl from "@sikaai/components/form/FormControl";
import { Button, Flex } from "@chakra-ui/react";
import {
  useGetSingleCollege,
  useUpdateSingleCollege,
} from "@sikaai/service/service-college";
import { useInitData } from "@sikaai/context/index";
import { isPermissionAvailable } from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  latitude: "",
  longitude: "",
};

const initalMarker = [27.708317, 85.3205817];

export const Location = ({ code }: { code: string }) => {
  const location = useLocation();
  const { id, type } = getTypeId(location.pathname);
  const { data: singleSchool, isLoading } = useGetSingleSchool({
    id,
    enabled: type === "school",
  });
  const { data: singleCollege } = useGetSingleCollege({
    id,
    enabled: type === "college",
  });

  const { handleSubmit, register, reset, watch } = useForm({
    defaultValues: initialValue,
  });
  const [markers, setMarkers] = useState<LatLng>();
  const { mutateAsync: updateSchool, isLoading: schoolLoading } =
    useUpdateSingleSchool();
  const { mutateAsync: updateCollege, isLoading: collegeLoading } =
    useUpdateSingleCollege();

  const handleLocationUpdate = async () => {
    type === "school"
      ? await updateSchool({
          id,
          data: {
            school_detail: {
              latitude: markers?.lat?.toString(),
              longitude: markers?.lng?.toString(),
            },
          },
        })
      : updateCollege({
          id,
          data: {
            college_detail: {
              latitude: markers?.lat?.toString(),
              longitude: markers?.lng?.toString(),
            },
          },
        });
  };

  useEffect(() => {
    if (markers) {
      reset({
        latitude: markers.lat.toString(),
        longitude: markers.lng.toString(),
      });
    }
  }, [markers]);

  useEffect(() => {
    if (singleSchool || singleCollege) {
      const singleDetail = singleSchool
        ? {
            latitude: singleSchool?.school_detail.latitude,
            longitude: singleSchool?.school_detail.longitude,
          }
        : {
            latitude: singleCollege?.college_detail.latitude,
            longitude: singleCollege?.college_detail.longitude,
          };
      const lat = +(singleDetail.latitude ?? "0");
      const lng = +(singleDetail.longitude ?? "0");
      reset({
        latitude: singleDetail.latitude ?? "",
        longitude: singleDetail.longitude ?? "",
      });
      const newPosition = new LatLng(lat, lng);

      setMarkers(newPosition);
    }
  }, [singleSchool || singleCollege]);

  const onSetLatLng = () => {
    const lat = +watch("latitude");
    const lng = +watch("longitude");
    const newPosition = new LatLng(lat, lng);

    setMarkers(newPosition);
  };

  const initData = useInitData();
  const isDisabled = isPermissionAvailable({
    data: initData?.data?.permissions[cmsPermissions[type]],
    permission: "update",
  })
    ? false
    : true;

  return (
    <div>
      <TitleComponent code={code} id={id} type={type} heading="Location" />
      <form onSubmit={handleSubmit(handleLocationUpdate)}>
        <Flex mt={3} gap={3} alignItems={"end"}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"latitude"}
            placeholder={"Enter Latitude"}
            label={"Latitude"}
            isRequired
            borderRadius="6px"
            isDisabled={isDisabled}
          />

          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"longitude"}
            placeholder={"Enter Longitude"}
            label={"Longitude"}
            isRequired
            borderRadius="6px"
            isDisabled={isDisabled}
          />
          <Button
            minW={"100px"}
            variant={"outline"}
            onClick={onSetLatLng}
            isDisabled={isDisabled}
          >
            View on Map
          </Button>
        </Flex>

        {!isLoading && (
          <MapComponentLeaflet
            initalValue={
              (singleSchool?.school_detail?.latitude
                ? [
                    singleSchool?.school_detail?.latitude,
                    singleSchool?.school_detail?.longitude,
                  ]
                : initalMarker) as LatLngExpression
            }
            markers={markers}
            setMarkers={setMarkers}
            isDisabled={isDisabled}
          />
        )}
        <Button
          isLoading={schoolLoading || collegeLoading}
          mt={4}
          type="submit"
          isDisabled={isDisabled}
        >
          Update
        </Button>
      </form>
    </div>
  );
};
