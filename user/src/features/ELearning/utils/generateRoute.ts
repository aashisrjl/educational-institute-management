import { Materials } from '@eduPlatform/enum';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { generatePath } from 'react-router-dom';

export const generateRoute = ({ id, type }: { id: string; type: string }) => {
  const route =
    Number(id) === 0
      ? ROUTES.PROTECTED.generateFullPath('E_LEARNING')
      : type === Materials.course
        ? generatePath(ROUTES.PROTECTED.generateFullPath('COURSE'), { id })
        : generatePath(ROUTES.PROTECTED.generateFullPath('ADMISSION_TEST'), {
            id,
          });
  return route;
};
