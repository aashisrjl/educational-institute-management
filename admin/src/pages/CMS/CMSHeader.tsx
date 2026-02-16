import {
  Box,
  Button,
  Flex,
  SimpleGrid,
  Spinner,
  Tab,
  TabList,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useGetHeaders,
  useUpdateHeaderList,
} from "@sikaai/service/service-header";
import { sikaai_colors } from "@sikaai/theme/color";
import { Fragment, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

// Change these constant definition
const Entitylist = {
  0: "school",
  1: "college",
  2: "university",
};

const TextData = {
  info: "About Us",
  course_fees: "Course & Fee",
  gallery: "Gallery",
  scholarship: "Scholarship",
  FAQ: "FAQ",
  QNA: "Q&A",
  rating: "Rating",
  article: "News & Article",
  location: "Location",
  admission: "Admission",
  program: "Program",
};

export const CMSHeader = () => {
  const [index, setIndex] = useState(1);
  const form = useForm();
  const { data, isLoading } = useGetHeaders({
    type: Entitylist[index as keyof typeof Entitylist],
  });
  const { mutateAsync, isLoading: updateLoading } = useUpdateHeaderList();

  const handleSubmit = async (data: Record<string, boolean>) => {
    try {
      const processedData = Object.keys(data).filter(key => data[key] === true);
      await mutateAsync({
        type: Entitylist[index as keyof typeof Entitylist],
        data: processedData,
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (data) {
      const formData: Record<string, boolean> = {};
      data.forEach(e => {
        formData[e.header_code as keyof typeof formData] = e.status;
      });
      form.reset({ ...formData });
    }
  }, [data]);

  return (
    <div>
      <BreadCrumb
        title={{
          name: "Institution Header",
          route: `${NAVIGATION_ROUTES.UPCOMING_EXAM}`,
        }}
        items={[]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <Tabs variant="soft-rounded" defaultIndex={1} onChange={setIndex}>
          <Flex justifyContent={"space-between"}>
            <Text
              fontSize={"xl"}
              fontWeight={"bold"}
              color={sikaai_colors.primary_500}
            >
              Institution Header
            </Text>
            <TabList
              borderRadius={"full"}
              as={Flex}
              justifyContent={"end"}
              backgroundColor={"gray.100"}
            >
              <Tab
                _selected={{
                  bg: sikaai_colors.primary_500,
                  color: "white",
                }}
              >
                School
              </Tab>
              <Tab
                _selected={{
                  bg: sikaai_colors.primary_500,
                  color: "white",
                }}
              >
                College
              </Tab>
              <Tab
                _selected={{
                  bg: sikaai_colors.primary_500,
                  color: "white",
                }}
              >
                Univeristy
              </Tab>
            </TabList>
          </Flex>
        </Tabs>
        {isLoading && <Spinner />}
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <SimpleGrid
            columns={4}
            mt={6}
            p={5}
            justifyContent={"center"}
            bg={sikaai_colors.gray_50}
          >
            {data?.map(e => (
              <Fragment key={e.header_code}>
                <FormControl
                  control={"checkbox"}
                  size="md"
                  register={form.register}
                  selectControl={form.control}
                  name={e.header_code}
                  placeholder={`Enter ${e.header_code}`}
                  label={`${TextData[e.header_code as keyof typeof TextData]}`}
                  borderRadius="6px"
                />
              </Fragment>
            ))}
          </SimpleGrid>
          <Flex justifyContent={"end"} mt={3}>
            <Button type="submit" isLoading={updateLoading}>
              Update
            </Button>
          </Flex>
        </form>
      </Box>
    </div>
  );
};
