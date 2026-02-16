import { Box } from '@chakra-ui/react';
import { MathJax, MathJaxContext } from 'better-react-mathjax';

export function PreviewMathText({ text }: { text: string }) {
  return (
    <MathJaxContext>
      <MathJax>
        <Box
          dangerouslySetInnerHTML={{ __html: text }}
          wordBreak={'break-word'}
          whiteSpace={'wrap'}
          sx={{
            ul: {
              paddingLeft: 6,
              paddingTop: 2,
              paddingBottom: 2,
            },
            ol: { paddingLeft: 6, paddingTop: 2, paddingBottom: 2 },
            li: { marginBottom: 1 },
          }}
        />
      </MathJax>
    </MathJaxContext>
  );
}
