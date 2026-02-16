import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_expansion_tile_type2.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

List<Map<String, dynamic>> codingTableData = [
  {
    'title': 'Alphabet',
    'data': ['A', 'B', 'C', '...', 'Y', 'Z']
  },
  {
    'title': 'Forward Order',
    'data': ['1', '2', '3', '...', '25', '26']
  },
  {
    'title': 'Reverse Order',
    'data': ['26', '25', '24', '...', '2', '1']
  },
];
List<Map<String, dynamic>> trickList = [
  {
    'title': 'Trick 1',
    'data':
        '(counting number of letters). Example: If “I Love you” is coded as 8. Then, what is the code for “ we hate them" ? Here, In I Love you, there are 8 letters. So, it is coded as 8. Similarly, in "We hate them" there are 10 letters. So, it is coded as 10.'
  },
  {
    'title': 'Trick 2',
    'data':
        '(sum of the forward for reverse order). Example: If Apple is coded as 50. Then what is the code for "Orange\'? Here, Apple = 1 + 16 +16 +12+5=50 Similarly,Orange = 15+18+1+14+7+5 = 60.'
  },
  {
    'title': 'Trick 3',
    'data':
        '(Direct Coding through order of alphabet) Example: If CINEMA is coded as 39145131. Then, what is the code for AEROPLANE?!!AEROPLANE = 15182021121145'
  },
  {
    'title': 'Trick 4',
    'data':
        '(Coding through number or symbol equal to the given letter)!!Example If PEN= @\$5 and PINEAPPLE =@65\$1@@42 Then, Code for NINE = ? Here,!!Then, NINE = 5652'
  },
  {
    'title': 'Trick 5',
    'data':
        '(Letter Coding)!! Example: In a certain code, POSITIVE Can be coded as EVITISOP, how is BELIEF written in that code ? Here,!!Letters of positive stated to write from right hand side, so code is obtained. Similarly,!!BELIEF to code as FEILEB Trick & (Substitution)!! Example If \'cook\' is called \'butter’, butter is Called \'manager\', \'manager\' is called teacher, \'teacher\' is called \'clerk\' and \'clerk\' is called \'Principal\'. Who will teach in a class? Clearly, a ‘teacher’ teaches in a class and as given "teacher" is called \'clerk. So, a \'clerk\' will teach in the class.',
  }
];

class CodingDecodingScreen extends StatelessWidget {
  const CodingDecodingScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Coding and decoding',
      child: SizedBox(
        height: MediaQuery.of(context).size.height,
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              GenericText(
                text: 'Points to remember',
                isSemiBold: true,
                fontSize: 16.sp,
                hasLineHeight: false,
              ),
              SizedBox(
                height: 16.h,
              ),
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  GenericText(
                    text: '1. ',
                    fontSize: 16.sp,
                    textColor: ColorConstants.greyColor27,
                    hasLineHeight: false,
                  ),
                  SizedBox(
                    width: 8.w,
                  ),
                  Expanded(
                    child: Table(
                      defaultColumnWidth: const IntrinsicColumnWidth(),
                      border: TableBorder.all(
                        borderRadius: BorderRadius.circular(8.r),
                        color: ColorConstants.gretColor82,
                      ),
                      children: codingTableData
                          .map(
                            (e) => _buildTableRow(
                              [
                                e['title'] as String,
                                ...e['data'] as List<String>
                              ],
                              isHeader: false,
                              index: ((codingTableData.indexOf(e)) + 1),
                            ),
                          )
                          .toList(),
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 16.h,
              ),
              RichText(
                text: TextSpan(
                  children: [
                    TextSpan(
                      text: '2. ',
                      style: getMediumStyle(
                        fontSize: 16.sp,
                        color: ColorConstants.greyColor27,
                      ),
                    ),
                    TextSpan(
                      text:
                          'To remember, the forward order of alphabet quickly, we remember the forward order of E, J,O,T,Y as E -> 5, J -> 10, O ->15, T -> 20 & Y -> 25.Then, find the order of the letter which lies between them.',
                      style: getMediumStyle(
                        fontSize: 16.sp,
                        color: ColorConstants.greyTextColor36,
                      ),
                    ),
                  ],
                ),
              ),
              RichText(
                text: TextSpan(
                  children: [
                    TextSpan(
                      text: '3. ',
                      style: getMediumStyle(
                        fontSize: 16.sp,
                        color: ColorConstants.greyColor27,
                      ),
                    ),
                    TextSpan(
                      text:
                          'Reverse order = 27-forward order For example, What is the reverse order of R ? First, Forward Order R = 18 Reverse order of R = 27-18 = 9',
                      style: getMediumStyle(
                        fontSize: 16.sp,
                        color: ColorConstants.greyTextColor36,
                      ),
                    ),
                  ],
                ),
              ),
              SizedBox(
                height: 16.h,
              ),
              ListView.separated(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemBuilder: (context, index) => GenericExpansionTileType2(
                  title: trickList[index]['title'] ?? 'N/a',
                  children: [
                    dynamicChild(
                      title: trickList[index]['title'],
                      trickList: trickList[index],
                    ),
                    SizedBox(
                      height: 16.h,
                    ),
                  ],
                ),
                separatorBuilder: (context, index) => SizedBox(
                  height: 16.h,
                ),
                itemCount: trickList.length,
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget dynamicChild({
    required String title,
    Map<String, dynamic>? trickList,
  }) {
    if (title.toLowerCase() == 'trick 1' || title.toLowerCase() == 'trick 2') {
      return GenericText(
        text: trickList?['data'],
        fontSize: 16.sp,
        textColor: ColorConstants.greyColor27,
      );
    }
    if (title.toLowerCase() == 'trick 3') {
      List<Widget> dynamicChildrenList = [];
      var dataList = trickList!['data'].toString().split('!!');
      for (var each in dataList) {
        dynamicChildrenList.add(
          GenericText(
            text: each,
            fontSize: 16.sp,
            textColor: ColorConstants.greyColor27,
          ),
        );
      }
      dynamicChildrenList.insert(
        1,
        Padding(
          padding: EdgeInsets.symmetric(vertical: 8.0.h),
          child: Image.asset(PngConstants.trickThreeImage),
        ),
      );
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: dynamicChildrenList,
      );
    }
    if (title.toLowerCase() == 'trick 4' || title.toLowerCase() == 'trick 5') {
      List<Widget> dynamicChildrenList = [];
      var dataList = trickList!['data'].toString().split('!!');
      for (var each in dataList) {
        dynamicChildrenList.add(
          GenericText(
            text: each,
            fontSize: 16.sp,
            textColor: ColorConstants.greyColor27,
          ),
        );
      }
      dynamicChildrenList.insert(
        title.toLowerCase() == 'trick 4' ? 1 : 2,
        Padding(
          padding: EdgeInsets.symmetric(vertical: 8.0.h),
          child: Table(
            defaultColumnWidth: const IntrinsicColumnWidth(),
            border: TableBorder.all(
              borderRadius: BorderRadius.circular(8.r),
              color: ColorConstants.gretColor82,
            ),
            children: [
              title.toLowerCase() == 'trick 4'
                  ? {
                      'title': 'P',
                      'data': ['I', 'N', 'E', 'A', 'P', 'P', 'L', 'E']
                    }
                  : {
                      'title': 'P',
                      'data': ['O', 'S', 'I', 'T', 'I', 'V', 'E']
                    },
              title.toLowerCase() == 'trick 4'
                  ? {
                      'title': '@',
                      'data': ['6', '5', '\$', '1', '@', '@', '4', '2']
                    }
                  : {
                      'title': 'E',
                      'data': ['V', 'I', 'T', 'I', 'S', 'O', 'P']
                    },
            ]
                .map(
                  (e) => _buildTableRow(
                    [e['title'] as String, ...e['data'] as List<String>],
                    isHeader: false,
                    index: ((codingTableData.indexOf(e)) + 1),
                    hasBold: false,
                  ),
                )
                .toList(),
          ),
        ),
      );

      dynamicChildrenList.insert(
        title.toLowerCase() == 'trick 4' ? 3 : 4,
        Padding(
          padding: EdgeInsets.symmetric(vertical: 8.0.h),
          child: Table(
            defaultColumnWidth: const IntrinsicColumnWidth(),
            border: TableBorder.all(
              borderRadius: BorderRadius.circular(8.r),
              color: ColorConstants.gretColor82,
            ),
            children: [
              title.toLowerCase() == 'trick 4'
                  ? {
                      'title': 'P',
                      'data': ['E', 'N']
                    }
                  : {
                      'title': 'B',
                      'data': ['E', 'L', 'I', 'E', 'F']
                    },
              title.toLowerCase() == 'trick 4'
                  ? {
                      'title': '@',
                      'data': ['\$', '5']
                    }
                  : {
                      'title': 'F',
                      'data': ['E', 'I', 'L', 'E', 'B']
                    },
            ]
                .map(
                  (e) => _buildTableRow(
                    [e['title'] as String, ...e['data'] as List<String>],
                    isHeader: false,
                    index: ((codingTableData.indexOf(e)) + 1),
                    hasBold: false,
                  ),
                )
                .toList(),
          ),
        ),
      );
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: dynamicChildrenList,
      );
    }
    return const SizedBox.shrink();
  }
}

TableRow _buildTableRow(
  List<String?> cells, {
  bool isHeader = false,
  required int index,
  bool hasBold = false,
}) {
  return TableRow(
    decoration: BoxDecoration(
      borderRadius: BorderRadius.circular(8.r),
      color: index.isEven
          ? ColorConstants.greyTableRowColor
          : ColorConstants.whiteColor,
    ),
    children: cells.map((cell) {
      return Container(
        padding: EdgeInsets.symmetric(
          vertical: 15.5.h,
          horizontal: 13.w,
        ),
        decoration: BoxDecoration(
          color: isHeader
              ? ColorConstants.circularAvatarPrimaryBackgroundColor
              : index.isEven
                  ? ColorConstants.greyTableRowColor
                  : ColorConstants.whiteColor,
          borderRadius: BorderRadius.only(
            topLeft: Radius.circular(8.r),
            topRight: Radius.circular(8.r),
          ),
        ),
        child: Align(
          alignment: Alignment.centerLeft,
          child: GenericText(
            hasLineHeight: false,
            text: cell.toString(),
            isSemiBold: isHeader
                ? true
                : cells.indexOf(cell) == 0
                    ? hasBold
                    : false,
            textColor: isHeader
                ? ColorConstants.primaryColor
                : cells.indexOf(cell).isOdd
                    ? ColorConstants.greyTableTextColor
                    : ColorConstants.greyColor18,
            fontSize: 14.sp,
          ),
        ),
      );
    }).toList(),
  );
}
