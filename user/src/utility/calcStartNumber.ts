import { SectionType } from '@eduPlatform/features/Exam';

export const generateStartNumber = (sectionData: SectionType[]) => {
  let startNumber = 0;
  return sectionData.map(({ id, question_count }) => {
    const startNumberData = {
      id: id,
      startNumber: startNumber,
    };
    startNumber += question_count;
    return startNumberData;
  });
};
