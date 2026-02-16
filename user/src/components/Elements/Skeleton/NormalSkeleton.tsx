import { Skeleton, VStack } from '@chakra-ui/react';
import { SkeletonComponentProps } from './type';

export const NormalSkeleton = ({
  height,
  width,
  borderRadius,
  isLoaded,
  skeletonLength,
}: SkeletonComponentProps) => {
  return (
    <>
      <VStack width={width} height={height}>
        {Array.from({ length: skeletonLength }, (_, index) => (
          <Skeleton
            height={height}
            borderRadius={borderRadius}
            width={width}
            key={index}
            isLoaded={isLoaded}
          />
        ))}
      </VStack>
    </>
  );
};
