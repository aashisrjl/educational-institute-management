import {
  Accordion,
  AccordionButton,
  AccordionItem,
  AccordionPanel,
  Box,
  VStack,
} from '@chakra-ui/react';
import { AddIcon, SubtractIcon } from '@eduPlatform/assets/svg';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { FAQType, SectionHeaderContentType } from '../types';
import { NotFound } from '@eduPlatform/components/ErrorPage';

export const CollegeFAQS = ({
  faqData,
  siteHeaderContent,
}: {
  faqData: FAQType[];
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  return (
    <VStack width={'100%'} py={{ base: 8, lg: 20 }} px={{ lg: 16 }}>
      <VStack width={'100%'} gap={8}>
        <SectionHead
          header="FAQ"
          title={siteHeaderContent?.site_title ?? 'Frequently Asked Question'}
          caption={siteHeaderContent?.site_content}
        />
        {!faqData?.length ? (
          <NotFound />
        ) : (
          <Box background={'white'} width={'100%'} px={6} borderRadius={12}>
            <Accordion width={'100%'} allowMultiple>
              {faqData?.map(({ answer_text, question_text, id }) => (
                <AccordionItem
                  py={6}
                  gap={2}
                  _last={{ borderBottomWidth: 0 }}
                  _first={{ borderTopWidth: 0 }}
                  key={id}
                >
                  {({ isExpanded }) => (
                    <>
                      <AccordionButton
                        py={0}
                        fontWeight={500}
                        _hover={{ background: 'none' }}
                      >
                        <Box
                          as="span"
                          flex="1"
                          textAlign="left"
                          noOfLines={2}
                          wordBreak={'break-word'}
                        >
                          {question_text}
                        </Box>
                        {isExpanded ? <SubtractIcon /> : <AddIcon />}
                      </AccordionButton>
                      <AccordionPanel
                        py={2}
                        fontSize={'sm'}
                        color={'gray.600'}
                        textAlign={'justify'}
                        wordBreak={'break-word'}
                      >
                        {answer_text}
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              ))}
            </Accordion>
          </Box>
        )}
      </VStack>
    </VStack>
  );
};
