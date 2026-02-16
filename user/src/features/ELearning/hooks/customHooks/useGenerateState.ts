import { Materials } from '@eduPlatform/enum';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { generatePath, useLocation, useParams } from 'react-router-dom';

export const useGenerateState = () => {
  const pathname = useLocation().pathname;
  const params = useParams();

  if ('id' in params) {
    const type =
      pathname ===
      generatePath(ROUTES.PROTECTED.generateFullPath('ADMISSION_TEST'), {
        id: params?.id,
      })
        ? Materials.admissionTest
        : Materials.course;

    return { id: params?.id, type, hasSearchComponent: false };
  } else {
    return { id: 0, type: Materials.course, hasSearchComponent: true };
  }
};
