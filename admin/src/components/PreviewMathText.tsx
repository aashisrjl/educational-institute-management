import { Box } from "@chakra-ui/react";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { MathMLToLaTeX } from "mathml-to-latex";

export function convertToCustomMathML(mathMLString: string) {
  const customMathMLString = mathMLString.replace(/mml:/g, "");

  return customMathMLString;
}

export function convertMathMLToLatex(inputString: string) {
  const mathMLRegex = /<math[\s\S]*?<\/math>/g;
  let result = "";
  let lastIndex = 0;

  let match;
  while ((match = mathMLRegex.exec(inputString)) !== null) {
    // Add the content before the current MathML match
    if (match.index > lastIndex) {
      result += inputString.slice(lastIndex, match.index);
    }

    // Add the converted MathML content
    result += `$${MathMLToLaTeX.convert(match[0])}$`;

    // Update the last index to the end of the current match
    lastIndex = match.index + match[0].length;
  }

  // Add any remaining text content after the last MathML match
  if (lastIndex < inputString.length) {
    result += inputString.slice(lastIndex);
  }

  return result;
}

function PreviewMathText({ text }: { text: string }) {
  return (
    <MathJaxContext>
      <MathJax>
        <Box
          dangerouslySetInnerHTML={{ __html: convertToCustomMathML(text) }}
          wordBreak={"break-all"}
        />
      </MathJax>
    </MathJaxContext>
  );
}

export default PreviewMathText;
