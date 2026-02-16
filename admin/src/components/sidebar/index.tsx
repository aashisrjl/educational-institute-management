import { Box, List, ListItem, Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
// import { FiInfo } from "react-icons/fi";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { sikaai_colors } from "@sikaai/theme/color";
import NavItem from "./NavItem";
import { images } from "@sikaai/assets/images";
import {
  AdvertisementIcon,
  CMSIcon,
  // AdvertisementIcon,
  DashboardIcon,
  DocumentTextIcon,
  ExamSetupIcon,
  // InstitutionIcon,
  LogoutIcon,
  RequestIcon,
  RolesIcon,
  // RequestIcon,
  ServiceIcon,
  // SettingsIcon,
  SettingTableIcon,
  UserIcon,
} from "@sikaai/assets/svgs";
import { TimeIcon } from "@chakra-ui/icons";
import TokenService, { Role } from "@sikaai/service/service-token";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { useGetInitData } from "@sikaai/service/service-dashboard";
import {
  isPermissionAvailable,
  MODULE_NAME,
  multiplePermission,
} from "@sikaai/utils/constant";

const Sidebar = ({
  isCollapse,
  isHovered,
  onEnterSidebar,
  onExitSidebar,
  width,
}: ISidebar) => {
  const token = TokenService.getTokenDetails();
  const { data } = useGetInitData();
  const permissonList = data?.permissions ? data.permissions : [];

  const instUrl = pathWithTrailingSlash(NAVIGATION_ROUTES.CMSDETAIL, {
    institution: token?.role?.toString() ?? "",
    inst_id: data?.id?.toString() ?? "",
  });
  const scholarshipUrl = pathWithTrailingSlash(
    NAVIGATION_ROUTES.SCHOLARSHIPREQUEST,
    {
      inst_type: token?.role?.toString() ?? "",
      id: data?.id?.toString() ?? "",
    }
  );

  const admissionUrl = pathWithTrailingSlash(
    NAVIGATION_ROUTES.ADMISSIONREQUEST,
    {
      inst_type: token?.role?.toString() ?? "",
      id: data?.id?.toString() ?? "",
    }
  );

  const instNav = [
    {
      name: "Dashboard",
      to: NAVIGATION_ROUTES.DASHBOARD,
      icon: <DashboardIcon />,
      visible: true,
    },
    {
      name: "CMS",
      to: instUrl,
      icon: <CMSIcon />,
      visible: true,
    },
    {
      name: "Application Request",
      to: NAVIGATION_ROUTES.APPLICATIONREQUEST,
      icon: <RequestIcon />,
      visible: true,
      child: [
        {
          name: "Scholarship",
          to: scholarshipUrl,
          visible: true,
        },
        {
          name: "Admission",
          to: admissionUrl,
          visible: true,
        },
      ],
    },
    {
      name: "Logout",
      to: NAVIGATION_ROUTES.LOGIN,
      icon: <LogoutIcon />,
      visible: true,
    },
  ];

  const navItems = [
    {
      name: "Dashboard",
      to: NAVIGATION_ROUTES.DASHBOARD,
      icon: <DashboardIcon />,
      visible: true,
    },

    {
      name: "Admission Test",
      to: NAVIGATION_ROUTES.ADMISSION_TEST,
      icon: <DocumentTextIcon />,
      visible: isPermissionAvailable({
        data: permissonList[
          MODULE_NAME.admissionTest as keyof typeof permissonList
        ],
        permission: "read",
      }),
    },
    {
      name: "Exam Setup",
      to: NAVIGATION_ROUTES.LIVE_EXAM,
      visible: multiplePermission({
        data: [
          permissonList[MODULE_NAME.liveExam as keyof typeof permissonList],
          permissonList[MODULE_NAME.mockExam as keyof typeof permissonList],
        ],
        permission: "read",
      }),
      icon: <ExamSetupIcon />,
      child: [
        {
          name: "Live Exam",
          to: NAVIGATION_ROUTES.LIVE_EXAM,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.liveExam as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "Mock Exam",
          to: NAVIGATION_ROUTES.MOCK_EXAM,
          visible: isPermissionAvailable({
            permission: "read",
            data: permissonList[
              MODULE_NAME.mockExam as keyof typeof permissonList
            ],
          }),
        },
      ],
    },
    {
      name: "Upcoming Exam",
      to: NAVIGATION_ROUTES.UPCOMING_EXAM,
      visible: isPermissionAvailable({
        data: permissonList[
          MODULE_NAME.upcomingExam as keyof typeof permissonList
        ],
        permission: "read",
      }),
      icon: <TimeIcon />,
    },
    // {
    //   name: "Institution Header",
    //   to: NAVIGATION_ROUTES.CMSHEADER,
    //   visible: true,
    //   icon: <InstitutionIcon />,
    // },

    {
      name: "Results",
      to: NAVIGATION_ROUTES.PUBLISHED_RESULT,
      icon: <ServiceIcon />,
      visible: multiplePermission({
        data: [
          permissonList[
            MODULE_NAME.publishedResult as keyof typeof permissonList
          ],
          permissonList[
            MODULE_NAME.unpublishedResult as keyof typeof permissonList
          ],
        ],
        permission: "read",
      }),
      child: [
        {
          name: "Published Results",
          to: NAVIGATION_ROUTES.PUBLISHED_RESULT,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.publishedResult as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "Unpublished Results",
          to: NAVIGATION_ROUTES.UNPUBLISHED_RESULT,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.unpublishedResult as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
      ],
    },
    {
      name: "CMS",
      to: NAVIGATION_ROUTES.PUBLISHED_RESULT,
      icon: <CMSIcon />,
      visible: multiplePermission({
        data: [
          permissonList[MODULE_NAME.courseCMS as keyof typeof permissonList],
          permissonList[MODULE_NAME.schoolCMS as keyof typeof permissonList],
          permissonList[
            MODULE_NAME.univeristyCMS as keyof typeof permissonList
          ],
          permissonList[MODULE_NAME.collegeCMS as keyof typeof permissonList],
        ],
        permission: "read",
      }),
      child: [
        {
          name: "University",
          to: NAVIGATION_ROUTES.CMSUNIVERSITY,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.univeristyCMS as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "College",
          to: NAVIGATION_ROUTES.CMSCOLLEGE,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.collegeCMS as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "Course",
          to: NAVIGATION_ROUTES.CMSCOURSE,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.courseCMS as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "School",
          to: NAVIGATION_ROUTES.CMSSCHOOL,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.schoolCMS as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
      ],
    },

    {
      name: "Claim Request",
      to: NAVIGATION_ROUTES.CLAIMCOLLEGE,
      icon: <AdvertisementIcon />,
      visible: multiplePermission({
        data: [
          permissonList[
            MODULE_NAME.claimRequestCollege as keyof typeof permissonList
          ],
          permissonList[
            MODULE_NAME.claimRequestSchool as keyof typeof permissonList
          ],
        ],
        permission: "read",
      }),
      child: [
        {
          name: "College",
          to: NAVIGATION_ROUTES.CLAIMCOLLEGE,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.claimRequestCollege as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "School",
          to: NAVIGATION_ROUTES.CLAIMSCHOOL,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.claimRequestSchool as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
      ],
    },
    {
      name: "Application Request",
      to: NAVIGATION_ROUTES.APPLICATIONREQUEST,
      icon: <RequestIcon />,
      visible: multiplePermission({
        data: [
          permissonList[
            MODULE_NAME.applicationRequestCollege as keyof typeof permissonList
          ],
          permissonList[
            MODULE_NAME.applicationRequestSchool as keyof typeof permissonList
          ],
        ],
        permission: "read",
      }),
      child: [
        {
          name: "College",
          to: NAVIGATION_ROUTES.APPLICATIONCOLLEGE,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.applicationRequestCollege as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "School",
          to: NAVIGATION_ROUTES.APPLICATIONSCHOOL,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.applicationRequestSchool as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
      ],
    },

    {
      name: "Roles",
      to: NAVIGATION_ROUTES.ROLES,
      icon: <RolesIcon />,
      visible: token?.role === Role.Admin,
    },
    {
      name: "User Management",
      to: NAVIGATION_ROUTES.USER_MANAGEMENT,
      icon: <UserIcon />,
      visible: isPermissionAvailable({
        data: permissonList[
          MODULE_NAME.userManagement as keyof typeof permissonList
        ],
        permission: "read",
      }),
    },
    {
      name: "Master Data",
      to: NAVIGATION_ROUTES.MASTERDATA,
      icon: <SettingTableIcon />,
      visible: multiplePermission({
        data: [
          permissonList[
            MODULE_NAME.collegeMaster as keyof typeof permissonList
          ],
          permissonList[MODULE_NAME.courseMaster as keyof typeof permissonList],
          permissonList[
            MODULE_NAME.universityMaster as keyof typeof permissonList
          ],
          permissonList[MODULE_NAME.schoolMaster as keyof typeof permissonList],
          permissonList[MODULE_NAME.examCenter as keyof typeof permissonList],
        ],
        permission: "read",
      }),
      child: [
        {
          name: "Courses",
          to: NAVIGATION_ROUTES.COURSE_LIST,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.courseMaster as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "Colleges",
          to: NAVIGATION_ROUTES.COLLEGE_LIST,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.collegeMaster as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "Universities",
          to: NAVIGATION_ROUTES.UNIVERSITY_LIST,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.universityMaster as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "Schools",
          to: NAVIGATION_ROUTES.SCHOOL_LIST,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.schoolMaster as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "Exam Centers",
          to: NAVIGATION_ROUTES.EXAM_CENTER,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.examCenter as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
      ],
    },
    {
      name: "LMS",
      to: NAVIGATION_ROUTES.LMSCOURSE,
      icon: <CMSIcon />,
      visible: multiplePermission({
        data: [
          permissonList[MODULE_NAME.courseLms as keyof typeof permissonList],
          permissonList[
            MODULE_NAME.admissionTestLms as keyof typeof permissonList
          ],
        ],
        permission: "read",
      }),
      child: [
        {
          name: "Course",
          to: NAVIGATION_ROUTES.LMSCOURSE,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.courseLms as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
        {
          name: "Admission Test",
          to: NAVIGATION_ROUTES.LMSADMISSION,
          visible: isPermissionAvailable({
            data: permissonList[
              MODULE_NAME.admissionTestLms as keyof typeof permissonList
            ],
            permission: "read",
          }),
        },
      ],
    },
    {
      name: "Forum",
      to: NAVIGATION_ROUTES.FORUM,
      icon: <DocumentTextIcon />, // Using existing icon
      visible: true, // No permission check needed
    },
    {
      name: "Logout",
      to: NAVIGATION_ROUTES.LOGIN,
      icon: <LogoutIcon />,
      visible: true,
    },
  ];

  return (
    <Box
      w={width}
      maxW={width}
      color={sikaai_colors.light_gray_text}
      sx={{
        "&::-webkit-scrollbar": {
          width: "3px",
          backgroundColor: sikaai_colors.primary,
        },
      }}
      transitionDuration="0.3s"
      position={"relative"}
      maxH="100vh"
      overflowY={"auto"}
      onMouseEnter={onEnterSidebar}
      onMouseLeave={onExitSidebar}
      bgColor={sikaai_colors.white}
    >
      <List>
        <ListItem mx={3} my={6}>
          <Link as={RouterLink} to={NAVIGATION_ROUTES.DASHBOARD}>
            <img
              src={images.logo}
              alt="logo"
              height={"150px"}
              width={"150px"}
            />
          </Link>
        </ListItem>
        {token?.role === Role.College || token?.role === Role.School
          ? instNav.map(item => (
              <NavItem
                key={item.name}
                {...item}
                isCollapse={isCollapse && !isHovered}
              />
            ))
          : navItems.map(item => (
              <NavItem
                key={item.name}
                {...item}
                isCollapse={isCollapse && !isHovered}
              />
            ))}
      </List>
    </Box>
  );
};

interface ISidebar {
  isCollapse: boolean;
  onEnterSidebar: () => void;
  onExitSidebar: () => void;
  isHovered: boolean;
  width: string;
}

export default Sidebar;
