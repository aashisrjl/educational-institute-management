import { StyleSheet, Text, View, Font } from '@react-pdf/renderer';
import React from 'react';
import {
  FontRobotoBold,
  FontRobotoItalic,
  FontRobotoRegular,
} from '@eduPlatform/assets/fonts';

Font.register({
  family: 'Roboto',
  fonts: [
    {
      src: FontRobotoRegular,
      fontWeight: 'medium',
    },
    {
      src: FontRobotoBold,
      fontWeight: 'bold',
    },
    {
      src: FontRobotoItalic,
      fontStyle: 'italic',
    },
  ],
});

const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontFamily: 'Roboto',
  },
  heading1: {
    fontSize: 24,
    marginBottom: 10,
  },
  heading2: {
    fontSize: 20,
    marginBottom: 10,
  },
  heading3: {
    fontSize: 18,
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 12,
    marginBottom: 10,
  },
  normal: { fontSize: 12 },
  italic: {
    fontSize: 12,
    fontStyle: 'italic',
    fontFamily: 'Roboto',
  },
  bold: {
    fontWeight: 'bold',
    fontSize: 12,
    fontFamily: 'Roboto',
  },
  list: {
    marginBottom: 10,
  },
  listItem: {
    fontSize: 12,
    marginBottom: 5,
  },
  table: {
    display: 'flex',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginBottom: 10,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableCol: {
    width: '50%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 5,
  },
  tableCell: {
    fontSize: 12,
  },
});

// Map HTML to React components
export const HtmlToPdf: React.FC<{ html: string }> = ({ html }) => {
  const createElement = (
    node: ChildNode | null,
    index: number,
  ): React.ReactNode => {
    if (!node) return null;

    if (node.nodeType === Node.TEXT_NODE) {
      return <Text key={`text-${index}`}>{node.textContent}</Text>;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as Element;
      const children = Array.from(element.childNodes).map((child, i) =>
        createElement(child, i),
      );

      switch (element.tagName.toLowerCase()) {
        case 'h1':
          return (
            <Text key={`h1-${index}`} style={styles.heading1}>
              {children}
            </Text>
          );
        case 'h2':
          return (
            <Text key={`h2-${index}`} style={styles.heading2}>
              {children}
            </Text>
          );
        case 'h3':
          return (
            <Text key={`h3-${index}`} style={styles.heading3}>
              {children}
            </Text>
          );
        case 'p':
          return (
            <Text key={`p-${index}`} style={styles.paragraph}>
              {children}
            </Text>
          );
        case 'strong':
        case 'b':
          return (
            <Text key={`bold-${index}`} style={styles.bold}>
              {children}
            </Text>
          );
        case 'i':
        case 'em':
          return (
            <Text key={`italic-${index}`} style={styles.italic}>
              {children}
            </Text>
          );
        case 'a':
          return (
            <Text key={`a-${index}`} style={styles.normal}>
              {children}
            </Text>
          );
        case 'ul':
        case 'ol':
          return (
            <View key={`list-${index}`} style={styles.list}>
              {children}
            </View>
          );
        case 'li':
          return (
            <Text key={`li-${index}`} style={styles.listItem}>
              • {children}
            </Text>
          );
        case 'figure':
          return <View key={`figure-${index}`}>{children}</View>;
        case 'table':
          return <View key={`table-${index}`}>{children}</View>;
        case 'tbody':
          return (
            <View key={`tbody-${index}`} style={styles.table}>
              {children}
            </View>
          );
        case 'tr':
          return (
            <View key={`tr-${index}`} style={styles.tableRow}>
              {children}
            </View>
          );
        case 'td':
          return (
            <View key={`td-${index}`} style={styles.tableCol}>
              <Text style={styles.tableCell}>{children}</Text>
            </View>
          );
        default:
          return null;
      }
    }

    return null;
  };

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const body = doc.body;

  return (
    <>
      {Array.from(body.childNodes).map((child, index) =>
        createElement(child, index),
      )}
    </>
  );
};
