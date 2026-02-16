import {
  Table,
  TableBodyProps,
  TableCellProps,
  TableContainer,
  TableHeadProps,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  VStack,
} from '@chakra-ui/react';

export const DynamicTable = <TableDataType extends Record<string, unknown>>({
  columns,
  data,
  headerProps,
  columnHeadingProps,
  bodyProps,
  hasBottomBorder,
}: {
  columns: Array<string>;
  data: TableDataType[];
  headerProps?: TableHeadProps;
  columnHeadingProps?: TableCellProps;
  bodyProps?: TableBodyProps;
  hasBottomBorder?: boolean;
}) => {
  return (
    <TableContainer borderRadius={'xl'} width={'100%'}>
      <Table>
        <Thead background={'primary.50'} {...headerProps}>
          <Tr>
            {columns.map((header) => (
              <Th
                border={0}
                fontSize={'md'}
                textTransform={'capitalize'}
                fontWeight={500}
                color={'gray.700'}
                py={4}
                key={header}
                {...columnHeadingProps}
              >
                {header}
              </Th>
            ))}
          </Tr>
        </Thead>
        <Tbody color={'gray.600'} {...bodyProps}>
          {data?.map((rows, index) => (
            <Tr key={index}>
              {Object.keys(rows).map((cell) => (
                <Td
                  borderColor={'gray.200'}
                  key={cell}
                  borderBottomWidth={
                    hasBottomBorder ? 1 : index === data?.length - 1 ? 0 : 1
                  }
                >
                  {Array.isArray(rows[cell as keyof typeof rows]) ? (
                    <VStack alignItems={'start'} gap={5}>
                      {(rows[cell as keyof typeof rows] as string[])?.map(
                        (text: string, index) => (
                          <Text key={text + index}>{text}</Text>
                        ),
                      )}
                    </VStack>
                  ) : (
                    (rows[cell as keyof typeof rows] as string)
                  )}
                </Td>
              ))}
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};
