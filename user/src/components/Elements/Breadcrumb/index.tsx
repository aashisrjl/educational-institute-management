import {
  BoxProps,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Button,
  HStack,
  Text,
} from '@chakra-ui/react';
import { ArrowLeftPrimary, Home } from '@eduPlatform/assets/svg';
import {
  InstitutionRoutes,
  ProtectedRoutes,
  ROUTES,
} from '@eduPlatform/routes/routes.constant';
import { useNavigate } from 'react-router-dom';

const generatePath = (
  path: keyof ProtectedRoutes | keyof InstitutionRoutes,
  isauthenticatedRoute: boolean,
) => {
  return isauthenticatedRoute
    ? ROUTES.PROTECTED.generateFullPath(path as keyof ProtectedRoutes)
    : ROUTES.INSTITUTION.generateFullPath(path as keyof InstitutionRoutes);
};

export const BreadCrumb = ({
  breadcrumb,
  breadcrumbText,
  additonalLinks,
  onClickBackButton,
  breadCrumbProps,
  hideBackButton,
}: {
  breadcrumb: Array<keyof ProtectedRoutes | keyof InstitutionRoutes>;
  breadcrumbText?: string;
  additonalLinks?: string;
  onClickBackButton?: () => void;
  breadCrumbProps?: BoxProps;
  hideBackButton?: boolean;
}) => {
  const isauthenticatedRoute =
    breadcrumb[breadcrumb.length - 1] in ROUTES.PROTECTED;
  const navigate = useNavigate();
  return (
    <HStack gap={4} flexWrap={'wrap'}>
      {!hideBackButton && (
        <Button
          gap={2}
          fontSize={'xs'}
          height={8}
          px={3}
          onClick={onClickBackButton ? onClickBackButton : () => navigate(-1)}
          variant={'primary_light'}
        >
          <ArrowLeftPrimary width={15} />
          <Text>Back</Text>
        </Button>
      )}
      <Breadcrumb color={'gray.500'} {...breadCrumbProps}>
        <BreadcrumbItem gap={2}>
          <Home />
          <BreadcrumbLink
            href={
              isauthenticatedRoute
                ? ROUTES.PROTECTED.generateFullPath('PROFILE')
                : ROUTES.LANDING
            }
          >
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>

        {breadcrumb.map((path, index) => (
          <BreadcrumbItem
            key={path}
            isCurrentPage={!additonalLinks && index === breadcrumb.length - 1}
          >
            <BreadcrumbLink
              fontWeight={
                !additonalLinks && index === breadcrumb.length - 1 ? 800 : 500
              }
              href={generatePath(path, isauthenticatedRoute)}
              _firstLetter={{
                textTransform: 'capitalize',
              }}
            >
              {path.replace(/_/g, ' ').toLowerCase()}
            </BreadcrumbLink>
          </BreadcrumbItem>
        ))}
        {additonalLinks && (
          <BreadcrumbItem isCurrentPage={true}>
            <BreadcrumbLink
              fontWeight={800}
              _firstLetter={{
                textTransform: 'capitalize',
              }}
            >
              {additonalLinks.replace(/_/g, ' ').toLowerCase()}
            </BreadcrumbLink>
          </BreadcrumbItem>
        )}
      </Breadcrumb>
      {breadcrumbText && (
        <HStack color={'gray.500'} fontWeight={500} {...breadCrumbProps}>
          <Text>--</Text>
          <Text>{breadcrumbText}</Text>
        </HStack>
      )}
    </HStack>
  );
};
