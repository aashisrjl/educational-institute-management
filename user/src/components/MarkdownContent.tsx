import { useEffect, useState } from 'react';
import { BoxProps, Flex } from '@chakra-ui/react';
import Markdown from 'markdown-to-jsx';

export const MarkdownContent = ({
  text,
  containerProps,
}: {
  text: string;
  containerProps?: BoxProps;
}) => {
  const [markdownText, setMarkDownText] = useState('');

  useEffect(() => {
    fetch(text)
      .then((res) => res.text())
      .then((text) => setMarkDownText(text));
  }, [text]);
  return (
    <Flex background={markdownText} p={5} borderRadius={16} {...containerProps}>
      <Markdown children={markdownText}></Markdown>
    </Flex>
  );
};
