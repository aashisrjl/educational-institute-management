import { Box } from "@chakra-ui/layout";
import {
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TabIndicator,
} from "@chakra-ui/tabs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import { sikaai_colors } from "@sikaai/theme/color";
import { useState } from "react";
import { CourseAbout } from "./CourseAbout";
import { WhyToJoin } from "./WhyToJoin";
import { JobProspect } from "./JobProspect";
import { CourseCriteria } from "./CourseCriteria";
import { CourseFAQ } from "./CourseFAQ";
import { useLocation } from "react-router-dom";
import { useAddTabParams } from "@sikaai/hooks/useAddTabParams";
import { CourseSyllabus } from "./CourseSyllabus";

// Backend api is not available yet
// const dummydata = {
//   0: "About Course",
//   1: "Why to join",
//   2: "Job Prospects",
//   3: "Syllabus",
//   4: "Criteria",
//   5: "FAQ",
// };

const dummydata = {
  0: "About Course",
  1: "Why to join",
  2: "Job Prospects",
  3: "Syllabus",
  4: "Criteria",
  5: "FAQ",
};
export const CourseCMSParent = () => {
  const { setParams, indexTab } = useAddTabParams({ tabKey: "tab" });

  const [section, setSection] = useState(indexTab);
  const { state } = useLocation() as { state: { name: string } };

  const handleTabsChange = (index: number) => {
    setParams({ value: index });
    setSection(index);
  };

  return (
    <div>
      <BreadCrumb
        title={{
          name: "CMS",
          route: "",
        }}
        items={[
          {
            name: `Course Detail`,
            route: ``,
          },
          {
            name: `${state?.name ?? "Course"}`,
            route: ``,
          },
          {
            name: `${dummydata[section as keyof typeof dummydata]}`,
            route: ``,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <Tabs
          position="relative"
          index={section}
          onChange={handleTabsChange}
          isLazy
        >
          <TabList>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>
              About Course
            </Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>
              Why to Join
            </Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>
              Job Prospects
            </Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>Syllabus</Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>Criteria</Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>FAQ</Tab>
          </TabList>
          <TabIndicator
            mt="-1.5px"
            height="2px"
            bg={sikaai_colors.primary_500}
            borderRadius="1px"
          />
          <TabPanels>
            <TabPanel>
              <CourseAbout />
            </TabPanel>
            <TabPanel>
              <WhyToJoin />
            </TabPanel>
            <TabPanel>
              <JobProspect />
            </TabPanel>
            <TabPanel>
              <CourseSyllabus />
            </TabPanel>
            <TabPanel>
              <CourseCriteria />
            </TabPanel>
            <TabPanel>
              <CourseFAQ />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </div>
  );
};
