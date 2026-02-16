import {
  Grid,
  Flex,
  Box,
  Tabs,
  TabList,
  Tab,
  Avatar,
  Text,
  GridItem,
  Select,
} from "@chakra-ui/react";
import { LineCharts } from "@sikaai/components/Charts/LineCharts";
import { PieChartWithGap } from "@sikaai/components/Charts/PieChartWithGap";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import {
  useGetInitData,
  useGetInstDashboard,
  useGetLineChartData,
  useGetPopularCourse,
} from "@sikaai/service/service-dashboard";
import { sikaai_colors } from "@sikaai/theme/color";
import { getImageURL } from "@sikaai/utils/string";
import { useMemo, useState } from "react";
import { CollegeScholarship } from "./CollegeScholarship";
import { generateYears } from "@sikaai/utils/date";

const period = {
  0: "weekly",
  1: "monthly",
};

const colors = [
  { start: "#72C8FF", end: "#1E85C7" },
  { start: "#FF9A56", end: "#E37125" },
  { start: "#79FFB8", end: "#38A169" },
];

const InstitutionDashboard = ({ id, role }: { role: string; id: string }) => {
  const [index, setIndex] = useState(0);
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const { data } = useGetInitData();

  const { data: dashboardData } = useGetInstDashboard(data?.id ?? "", role);
  const { data: popularCourse } = useGetPopularCourse({
    college_id: data?.id ?? "",
    year,
  });
  const { data: lineData } = useGetLineChartData({
    id,
    type: role,
    period: period[index as keyof typeof period],
  });

  const cardsData = useMemo(
    () => [
      {
        cardTitle: "Total Views",
        cardNumber: dashboardData?.total_view_count,
      },

      {
        cardTitle: "Total Rating",
        cardNumber: dashboardData?.average_rating_count,
      },
      {
        cardTitle: "Scholarship Application",
        cardNumber: dashboardData?.scholarship_count,
      },
      {
        cardTitle: "Admission Application",
        cardNumber: dashboardData?.total_apply_request_count,
      },
    ],
    [dashboardData]
  );
  return (
    <div>
      <BreadCrumb
        title={{
          name: data?.name ?? "",
          route: "",
        }}
        items={[{ name: "Dashboard", route: "/" }]}
      />
      <Grid templateColumns={role === "college" ? "3fr 1fr" : "auto"} gap={4}>
        <GridItem>
          <Grid
            templateColumns={{
              sm: "1fr",
              md: "repeat(2,1fr)",
              lg: "repeat(4,1fr)",
            }}
            gap={6}
          >
            {cardsData?.map(item => {
              return (
                <GridItem
                  key={item?.cardTitle}
                  bg={sikaai_colors.white}
                  borderRadius={"16px"}
                >
                  <Flex padding={4}>
                    <Box m={1}>
                      <Text
                        fontWeight={500}
                        color={"gray.600"}
                        fontSize={"16px"}
                      >
                        {item?.cardTitle}
                      </Text>
                      <Text
                        fontWeight={700}
                        fontSize={"20px"}
                        color={"gray.900"}
                      >
                        <>{item?.cardNumber}</>
                      </Text>
                    </Box>
                  </Flex>
                </GridItem>
              );
            })}
          </Grid>

          <Grid
            gap={6}
            templateColumns={role === "college" ? { "2xl": "2fr 1fr" } : "auto"}
            mt={3}
          >
            <GridItem height={"450px"} bg={"white"} borderRadius={"lg"} p={3}>
              <Tabs
                variant="soft-rounded"
                defaultIndex={0}
                onChange={setIndex}
                mb={3}
              >
                <Flex justifyContent={"space-between"}>
                  <Text
                    color={sikaai_colors.light_gray_text}
                    fontSize={"sm"}
                    fontWeight={"bold"}
                    mb={6}
                  >
                    Total Application Detail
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
                      Weekly
                    </Tab>
                    <Tab
                      _selected={{
                        bg: sikaai_colors.primary_500,
                        color: "white",
                      }}
                    >
                      Monthly
                    </Tab>
                  </TabList>
                </Flex>
              </Tabs>
              <LineCharts
                data={lineData}
                colors={["#E37125", "#1E85C7"]}
                dataKey={["scholarshipRequest", "admissionRequest"]}
              />
            </GridItem>
            {role === "college" && (
              <GridItem height={"450px"} bg={"white"} borderRadius={"lg"} p={3}>
                <Flex justifyContent={"space-between"} alignItems={"center"}>
                  <Text fontSize={"md"} fontWeight={"semibold"}>
                    Course Popularity
                  </Text>
                  <Select
                    maxW={"100px"}
                    onChange={event => setYear(event.target.value)}
                  >
                    {generateYears(10).map(item => {
                      return (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      );
                    })}
                  </Select>
                </Flex>
                <PieChartWithGap
                  hasLegend
                  data={popularCourse ?? []}
                  colors={colors}
                  innerRadius={80}
                  outerRadius={120}
                  height={350}
                  labelProps={{
                    label: {
                      title:
                        popularCourse
                          ?.reduce((total, curr) => total + curr.value, 0)
                          .toString() ?? "",
                      description: "Student Applied",
                    },
                    diameter: "130px",
                    topPosition: "26%",
                  }}
                />
              </GridItem>
            )}
          </Grid>
        </GridItem>
        {role === "college" && (
          <GridItem mb={5} as={Flex} flexDirection={"column"} gap={5}>
            <Box
              as={Flex}
              flexDirection={"column"}
              bg={"white"}
              p={3}
              borderRadius={"lg"}
              gap={3}
            >
              <Text fontSize={"lg"} fontWeight={"bold"}>
                Recent Q & A
              </Text>

              <Box>
                {dashboardData?.pending_reply_ask_and_answer_qna?.length ===
                  0 && <>No Data</>}
                {dashboardData?.pending_reply_ask_and_answer_qna
                  ?.slice(0, 3)
                  ?.map(e => (
                    <Flex
                      mt={3}
                      gap={1}
                      key={e.id}
                      flexDirection={"column"}
                      shadow={"md"}
                      p={3}
                      borderRadius={"lg"}
                    >
                      <Text noOfLines={2}>{e.ask_text}</Text>
                      <Flex gap={2}>
                        <Avatar
                          size="xs"
                          name={"Hello"}
                          src={getImageURL("")}
                        />
                        <Text fontWeight={"semibold"}>{e.ask_user_id}</Text>
                      </Flex>
                    </Flex>
                  ))}
              </Box>
            </Box>
          </GridItem>
        )}
      </Grid>
      <CollegeScholarship
        applyrequest={dashboardData?.apply_request}
        scholarship={dashboardData?.scholarship}
      />
    </div>
  );
};

export default InstitutionDashboard;
