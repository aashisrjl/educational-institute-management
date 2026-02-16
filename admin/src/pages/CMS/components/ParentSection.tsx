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
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Information } from "./Information";
import { Scholarship } from "./Scholarship";
import { NewsArticle } from "./NewsArticle";
import { FAQDetails } from "./FAQ";
import { AskedQuestion } from "./AskedQuestion";
import { GalleryPage } from "./Gallery";
import { CoursesFee } from "./CoursesFee";
import { RatingView } from "./Rating";
import { getTypeId, titleCase } from "@sikaai/utils/string";
import { useGetHeaders } from "@sikaai/service/service-header";
import { ProgramList } from "./ProgramList";
import { Admission } from "./Admission";
import { Location } from "./Location";
import { useAddTabParams } from "@sikaai/hooks/useAddTabParams";
import TokenService, { Role } from "@sikaai/service/service-token";
import { useGetInitData } from "@sikaai/service/service-dashboard";

type LocationStateType = {
  institution: string;
  inst_id: string;
};

const compList = {
  info: { component: <Information code="info" />, name: "About Us" },
  course_fees: {
    component: <CoursesFee code="course_fees" />,
    name: "Course & Fee",
  },
  gallery: { component: <GalleryPage code="gallery" />, name: "Gallery" },
  scholarship: {
    component: <Scholarship code="scholarship" />,
    name: "Scholarship",
  },
  FAQ: { component: <FAQDetails code="FAQ" />, name: "FAQ" },
  QNA: { component: <AskedQuestion code="QNA" />, name: "Q&A" },
  rating: { component: <RatingView code="rating" />, name: "Rating" },
  article: {
    component: <NewsArticle code="article" />,
    name: "News & Article",
  },
  program: { component: <ProgramList code="program" />, name: "Program" },
  admission: { component: <Admission code="admission" />, name: "Admission" },
  location: { component: <Location code="location" />, name: "Location" },
};

export const ParentSectionCMS = () => {
  const { setParams, indexTab } = useAddTabParams({ tabKey: "tab" });
  const [section, setSection] = useState(indexTab);
  const { institution: inst_type } = useParams() as LocationStateType;
  const { data } = useGetHeaders({ type: inst_type });
  const displayData = data ? data.filter(e => e.status) : [];
  const { state } = useLocation() as { state: { name: string } };
  const { data: init } = useGetInitData();
  const navigate = useNavigate();
  const { id: inst_id } = getTypeId(location.pathname);

  const token = TokenService.getTokenDetails();

  const handleTabsChange = (index: number) => {
    setParams({ value: index });
    setSection(index);
  };

  useEffect(() => {
    if (token && inst_id && init?.id && token?.role !== Role.Admin) {
      if (inst_id !== init.id.toString()) {
        navigate("/", { replace: true });
      }
    }
  }, [token, init, inst_id]);

  return (
    <div>
      {token?.role === Role.College || token?.role === Role.School ? (
        <BreadCrumb
          title={{
            name: init?.name ?? "",
            route: "",
          }}
          items={[
            {
              name: `${
                compList[
                  displayData[section]?.header_code as keyof typeof compList
                ]?.name ?? ""
              }`,
              route: ``,
            },
          ]}
        />
      ) : (
        <BreadCrumb
          title={{
            name: "CMS",
            route: "",
          }}
          items={[
            {
              name: `${titleCase(inst_type)} Profile`,
              route: ``,
            },
            {
              name: `${state?.name ?? `${titleCase(inst_type)}`}`,
              route: ``,
            },
            {
              name: `${
                compList[
                  displayData[section]?.header_code as keyof typeof compList
                ]?.name ?? ""
              }`,
              route: ``,
            },
          ]}
        />
      )}
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <Tabs
          position="relative"
          index={section}
          onChange={handleTabsChange}
          isLazy
        >
          <TabList>
            {displayData
              .filter(e => e.status)
              .map(item => (
                <Tab
                  _selected={{ color: sikaai_colors.primary_500 }}
                  key={item.header_code}
                >
                  {compList[item?.header_code as keyof typeof compList]?.name ??
                    item.header_code}
                </Tab>
              ))}
          </TabList>
          <TabIndicator
            mt="-1.5px"
            height="2px"
            bg={sikaai_colors.primary_500}
            borderRadius="1px"
          />
          <TabPanels>
            {displayData
              .filter(e => e.status)
              .map(item => (
                <TabPanel key={item.header_code}>
                  {compList[item?.header_code as keyof typeof compList]
                    ?.component ?? <></>}
                </TabPanel>
              ))}
          </TabPanels>
        </Tabs>
      </Box>
    </div>
  );
};
