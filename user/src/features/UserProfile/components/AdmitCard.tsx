import { imagePath } from '@eduPlatform/utility/imagePath';
import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
  Font,
} from '@react-pdf/renderer';
import { AdmitCardUserInfoType } from '../type';
import { Html } from 'react-pdf-html';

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
    display: 'flex',
    flexDirection: 'column',
    padding: 20,
    gap: 20,
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  userInfoContainer: {
    display: 'flex',
    gap: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  userDetailContainter: {
    display: 'flex',
    gap: 8,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  userInfoItem: {
    fontSize: 12,
  },
  photoContainer: {
    width: 132,
    height: 170,
    border: 1,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 12,
  },
  image: {
    width: 132,
    height: 170,
  },

  examRegulations: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  regulationList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  regulationItem: {
    display: 'flex',
    flexDirection: 'row',
    gap: 4,
    fontSize: 12,
    overflowWrap: 'break-word',
    paddingRight: 20,
  },
  regulationItemNumber: {
    display: 'flex',
    justifyContent: 'flex-end',
    textAlign: 'right',
    width: 20,
    fontSize: 12,
  },
});
export const AdmitCard = ({
  admit_card_data,
  type,
}: {
  admit_card_data?: AdmitCardUserInfoType;
  type: string;
}) => {
  const instructions = admit_card_data?.exam_instructions
    .replace(/<figure class="table">/g, '')
    .replace(/<\/figure>/g, '');
  const html = `<html>
<body style="font-size: 12;">
  <style>
  strong {
    font-weight: bold;
    font-size: 12;
    font-family: Roboto;
     margin-top: 2;
    margin-bottom: 2;
  }
  i {
   font-style: italic;
    font-size: 12;
    font-family: Roboto;
    margin-top: 2;
    margin-bottom: 2;
  }
  h2 {
    font-size: 20;
    margin-top: 4;
    margin-bottom: 4;
  }
  h3 {
    font-size: 18;
    margin-top: 4;
    margin-bottom: 4;
  }
  h4 {
    font-size: 16;
    margin-top: 4;
    margin-bottom: 4;
  }
  p {
    font-size: 12;
    margin-top: 6;
    margin-bottom: 6;
  }
  ol {
    margin-top: 6;
    margin-bottom: 6;
  }
  ul {
    margin-top: 6;
    margin-bottom: 6;
  }
  li{
    margin-top: 2;
    margin-bottom: 2;
  }
  table {
    border-collapse: collapse;
    width: 100%; 
  }

  table, th, td {
    border: 1px solid black; 
  }
  th, td {
    padding: 3; 
    text-align: left; 
  }
  </style>
  ${instructions}
</body>
</html>
`;
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.title}>Saral Shikshya</Text>
          <Text style={styles.subTitle}>Presents</Text>
          <Text style={styles.subTitle}>{admit_card_data?.exam_name}</Text>
        </View>

        <View style={styles.userInfoContainer}>
          <View style={styles.userDetailContainter}>
            <Text style={styles.userInfoItem}>
              Registration No: {admit_card_data?.registration_number}
            </Text>
            <Text style={styles.userInfoItem}>
              Symbol No: {admit_card_data?.symbol_no}
            </Text>
            <Text style={styles.userInfoItem}>
              Student Name: {admit_card_data?.student_name}
            </Text>
            <Text style={styles.userInfoItem}>
              Gender: {admit_card_data?.gender}
            </Text>
            <Text style={styles.userInfoItem}>
              Date of Birth: {admit_card_data?.date_of_birth}
            </Text>
            {/* <Text style={styles.userInfoItem}>
              Course: {admit_card_data?.course}
            </Text> */}
            <Text style={styles.userInfoItem}>
              Exam Date: {admit_card_data?.exam_date}
            </Text>
            <Text style={styles.userInfoItem}>
              Exam Time: {admit_card_data?.exam_time}
            </Text>
            {type === 'ph' && (
              <Text style={styles.userInfoItem}>
                Exam Center: {admit_card_data?.exam_center}
              </Text>
            )}
          </View>
          <View style={!admit_card_data?.photo ? styles.photoContainer : {}}>
            {!admit_card_data?.photo && <Text>PP Size Photo</Text>}
            {admit_card_data?.photo && (
              <Image
                style={styles.image}
                src={imagePath(`/media/${admit_card_data?.photo}`)}
              />
            )}
          </View>
        </View>

        <View style={styles.examRegulations}>
          <Text style={styles.subTitle}>
            Examination Regulations to be observed by Examinees
          </Text>
        </View>
        <Html>{html}</Html>
      </Page>
    </Document>
  );
};
