import { Box } from "@chakra-ui/layout";
import { TabPanel, TabPanels } from "@chakra-ui/react";
import { Tab, TabIndicator, TabList, Tabs } from "@chakra-ui/tabs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import { useAddTabParams } from "@sikaai/hooks/useAddTabParams";
import { sikaai_colors } from "@sikaai/theme/color";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { About } from "./components/About";
import { Artifacts } from "./components/Artifacts";
import { ExamPattern } from "./components/ExamPattern";
import { Notes } from "./components/Notes";
import { LiveClass } from "./components/LiveClass";
import { AudioVideo } from "./components/AudioVideo";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";

const breadCrumbText = {
  0: "About Admission Test",
  1: "Books",
  2: "Live Classes",
  3: "Audio and Video",
  4: "Question and Solution",
  5: "Syllabus",
  6: "Notes",
};
export const AdmssionLMSParent = () => {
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
          name: "LMS",
          route: "",
        }}
        items={[
          {
            name: `${state?.name ?? "Admission Test"}`,
            route: NAVIGATION_ROUTES.LMSADMISSION,
          },
          {
            name: `${breadCrumbText[section as keyof typeof breadCrumbText]}`,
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
              About Admssion Test
            </Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>Books</Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>
              Live Classes
            </Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>
              Audio and Video
            </Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>
              Questions and Solution
            </Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>Syllabus</Tab>
            <Tab _selected={{ color: sikaai_colors.primary_500 }}>Notes</Tab>
          </TabList>
          <TabIndicator
            mt="-1.5px"
            height="2px"
            bg={sikaai_colors.primary_500}
            borderRadius="1px"
          />
          <TabPanels>
            <TabPanel>
              <About />
            </TabPanel>
            <TabPanel>
              <Artifacts artifactsType="book" title="Books" />
            </TabPanel>
            <TabPanel>
              <LiveClass />
            </TabPanel>
            <TabPanel>
              <AudioVideo />
            </TabPanel>
            <TabPanel>
              <Artifacts
                artifactsType="qs_soln"
                title="Question and Solution"
              />
            </TabPanel>
            <TabPanel>
              <ExamPattern />
            </TabPanel>
            <TabPanel>
              <Notes />
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </div>
  );
};
