import {
  Avatar,
  Box,
  Flex,
  Grid,
  GridItem,
  Spinner,
  Tab,
  TabList,
  Tabs,
  Text,
} from "@chakra-ui/react";
import {
  // ActiveTeacherIcon,
  DashboardAdmission,
  DashboardLive,
  DashboardMock,
  DashboardPhysical,
} from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import { sikaai_colors } from "@sikaai/theme/color";
import { useEffect, useMemo, useState } from "react";
import {
  useGetAdminBarData,
  useGetAdminDashboard,
} from "@sikaai/service/service-dashboard";
import { BarCharts } from "@sikaai/components/Charts/BarCharts";
import { useGetCollegeList } from "@sikaai/service/service-college";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { useForm } from "react-hook-form";
import FormControl from "@sikaai/components/form/FormControl";
import { useGetAllQuestions } from "@sikaai/service/service-askedquestion";
import { getImageURL } from "@sikaai/utils/string";
import { ClaimRequestDashboard } from "./ClaimRequestDashboard";
import { DashExamApproval } from "./DashExamApproval";
import { RecentOnboard } from "./RecentOnboard";
import { transformBarData } from "@sikaai/utils/object";
import { generatePath, Link } from "react-router-dom";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { isPermissionAvailable } from "@sikaai/utils/constant";
import { useInitData } from "@sikaai/context/index";

const period = {
  0: "weekly",
  1: "monthly",
  2: "yearly",
};

export const AdminDashboard = () => {
  const form = useForm();
  const [index, setIndex] = useState(0);

  const initData = useInitData();

  const permissions = {
    masterCollegeData: isPermissionAvailable({
      data: initData?.data?.permissions["collegeMaster"],
      permission: "read",
    }),
    collegeCMS: isPermissionAvailable({
      data: initData?.data?.permissions["college_cms"],
      permission: "read",
    }),
    claimRequestSchool: isPermissionAvailable({
      data: initData?.data?.permissions["claim_request_school"],
      permission: "read",
    }),
    ClaimRequestCollege: isPermissionAvailable({
      data: initData?.data?.permissions["claim_request_college"],
      permission: "read",
    }),
    admissionDashboard: isPermissionAvailable({
      data: initData?.data?.permissions["admin_dashboard"],
      permission: "read",
    }),
  };

  //react query
  const { data: adminData } = useGetAdminDashboard({
    enabled: permissions.admissionDashboard,
  });
  const { data: adminBar } = useGetAdminBarData(
    period[index as keyof typeof period]
  );

  const transformed = transformBarData(adminBar);

  // Get College List
  const { data: collegeList } = useGetCollegeList({
    enabled: permissions.masterCollegeData,
    search: "",
  });
  const { data: QAList, isLoading: allQuestionLoading } = useGetAllQuestions({
    id: form.watch("college_id"),
    type: "college",
    enabled: !!form.watch("college_id") && permissions.collegeCMS,
  });

  const collegeOptions = formatSelectOptions({
    data: collegeList,
    labelKeys: ["name"],
    valueKey: "id",
  });

  const collegeName = collegeOptions?.find(
    (e: any) => `${e?.value}` === form.watch("college_id")
  )?.label;

  const cardsData = useMemo(
    () => [
      {
        cardTitle: "Total Students",
        cardNumber: adminData?.active_students_count,
      },

      {
        cardTitle: "Total College",
        cardNumber: adminData?.total_college_count,
      },
      {
        cardTitle: "Total School",
        cardNumber: adminData?.total_school_count,
      },
      {
        cardTitle: "Total Courses",
        cardNumber: adminData?.total_course_count,
      },
    ],
    [adminData]
  );

  useEffect(() => {
    if (collegeList) {
      form.reset({ college_id: collegeList[0]?.id ?? 0 });
    }
  }, [collegeList]);

  return (
    <>
      <BreadCrumb items={[]} title={{ name: "Dashboard", route: "/" }} />
      <Grid templateColumns={"3fr 1fr"} gap={4} mb={2}>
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
          <Grid gap={6} marginTop={"20px"}>
            <GridItem
              justifyContent={"center"}
              background={"white"}
              borderRadius={"14px"}
              p={6}
              pb={10}
              width={"100%"}
              height={"460px"}
            >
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
                    STUDENTS ONBOARD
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
                    <Tab
                      _selected={{
                        bg: sikaai_colors.primary_500,
                        color: "white",
                      }}
                    >
                      Yearly
                    </Tab>
                  </TabList>
                </Flex>
              </Tabs>
              <BarCharts
                data={transformed}
                barSize={30}
                color={Array.from(
                  { length: transformed.length },
                  () => "#E5EEF7"
                )}
                yAxisTickCount={6}
              />
            </GridItem>
          </Grid>
        </GridItem>
        <GridItem mb={5} as={Flex} flexDirection={"column"} gap={5}>
          <Box
            as={Flex}
            flexDirection={"column"}
            bg={"white"}
            p={3}
            borderRadius={"lg"}
            gap={3}
          >
            <Text fontWeight={"bold"} fontSize={"lg"}>
              Exam and Test Count
            </Text>
            <Flex
              justifyContent={"space-between"}
              bg={"gray.100"}
              p={2}
              borderRadius={"md"}
            >
              <Flex alignItems={"center"} gap={1}>
                <DashboardLive />
                <Text>Online Exam</Text>
              </Flex>
              <Text>{adminData?.type_exam_count.online}</Text>
            </Flex>
            <Flex
              justifyContent={"space-between"}
              bg={"gray.100"}
              p={2}
              borderRadius={"md"}
            >
              <Flex alignItems={"center"} gap={1}>
                <DashboardPhysical />
                <Text>Physical Exam</Text>
              </Flex>

              <Text>{adminData?.type_exam_count.physical}</Text>
            </Flex>
            <Flex
              justifyContent={"space-between"}
              bg={"gray.100"}
              p={2}
              borderRadius={"md"}
            >
              <Flex alignItems={"center"} gap={1}>
                <DashboardMock />
                <Text>Mock Exam</Text>
              </Flex>

              <Text>{adminData?.mock_exam_count}</Text>
            </Flex>
            <Flex
              justifyContent={"space-between"}
              bg={"gray.100"}
              p={2}
              borderRadius={"md"}
            >
              <Flex alignItems={"center"} gap={1}>
                <DashboardAdmission />
                <Text>Admission Test</Text>
              </Flex>

              <Text>{adminData?.admission_test_count}</Text>
            </Flex>
          </Box>
          {permissions.masterCollegeData && permissions.collegeCMS && (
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
              <FormControl
                control={"select"}
                options={collegeOptions}
                size={"md"}
                name={"college_id"}
                placeholder={"Pick College"}
                register={form.register}
                selectControl={form.control}
              />
              <Box>
                {allQuestionLoading && <Spinner />}
                {QAList?.length === 0 && <>No Data</>}
                {QAList?.slice(0, 2).map(e => (
                  <Flex
                    mt={3}
                    gap={1}
                    key={e.id}
                    flexDirection={"column"}
                    shadow={"md"}
                    p={3}
                    borderRadius={"lg"}
                  >
                    <Text
                      noOfLines={2}
                      textDecoration={"underline"}
                      as={Link}
                      to={
                        generatePath(NAVIGATION_ROUTES.CMSDETAIL, {
                          institution: "college",
                          inst_id: e.entity_id,
                        }) + "?tab=5"
                      }
                      state={{
                        name: collegeName,
                      }}
                    >
                      {e.ask_text}
                    </Text>
                    <Flex gap={2}>
                      <Avatar
                        size="xs"
                        name={e.ask_user}
                        src={getImageURL(e?.ask_user_profile_picture ?? "")}
                      />
                      <Text fontWeight={"semibold"}>{e.ask_user}</Text>
                    </Flex>
                  </Flex>
                ))}
              </Box>
            </Box>
          )}
        </GridItem>
      </Grid>
      <Flex justifyContent={"space-between"} gap={4}>
        {(permissions.claimRequestSchool ||
          permissions.ClaimRequestCollege) && (
          <Box flex={1} bg={"white"} borderRadius={"lg"}>
            <ClaimRequestDashboard />
          </Box>
        )}
        <Box flex={1} bg={"white"} borderRadius={"lg"}>
          <DashExamApproval
            data={adminData?.pending_examination_approval ?? []}
          />
        </Box>
      </Flex>
      <RecentOnboard />
    </>
  );
};
