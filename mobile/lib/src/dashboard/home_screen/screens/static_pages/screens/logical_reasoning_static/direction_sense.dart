import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_expansion_tile_type2.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

List<Map<String, dynamic>> trickList = [
  {
    'title': 'Trick 1',
    'data':
        'Gita turns East from her office and then turns south again. In which direction is she now facing?!!Now, She is turning towards South - East.'
  },
  {'title': 'Trick 2', 'data': ''},
  {
    'title': 'Trick 3',
    'data':
        'If East means North-West. Then what will the North become?!!Here, When East becomes. North-West, there is a rotation of 135° ACW. So, similarly When North rotates 135° ACW, it turns to South-West \nHence, the North becomes South-West.'
  },
  {
    'title': 'Trick 4',
    'data':
        'A man walks 1 km to East and then he turns south and walks 5 km. Again, he turns to East and Walks 2 km after this he turns to North and walk 9 km. Now, how far is he from his starting point? PT=?'
  },
];

class DirectionSenseScreen extends StatelessWidget {
  const DirectionSenseScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Direction sense test',
      child: SizedBox(
        height: MediaQuery.of(context).size.height,
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              GenericText(
                text: 'Main Directions',
                isSemiBold: true,
                fontSize: 16.sp,
                hasLineHeight: false,
              ),
              SizedBox(
                height: 10.h,
              ),
              GenericText(
                text:
                    'North (N), South (s), East (E) and West (W) Cardinal directions.\nNorth-East (NE), North-WEST (NW) South-East (SE) and south-West (SW).',
                fontSize: 16.sp,
              ),
              SizedBox(
                height: 16.h,
              ),
              Center(
                child: Image.asset(
                  PngConstants.directionSense1,
                  width: 194.w,
                  height: 199.h,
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

    if (title.toLowerCase() != 'trick 2' && title.toLowerCase() != 'trick 4') {
      dynamicChildrenList.insert(
        1,
        Padding(
          padding: EdgeInsets.symmetric(vertical: 8.0.h),
          child: Image.asset(
            title.toLowerCase() == 'trick 1'
                ? PngConstants.directionSense2
                : title.toLowerCase() == 'trick 3'
                    ? PngConstants.directionSense4
                    : PngConstants.directionSense5,
            width: title.toLowerCase() == 'trick 1'
                ? 318.w
                : title.toLowerCase() == 'trick 3'
                    ? 150.w
                    : 190.w,
          ),
        ),
      );
    } else if (title.toLowerCase() == 'trick 2') {
      dynamicChildrenList = [
        GenericText(
          text:
              'Hari is facing to the North now Then he turns 50° CW, again he turns 70° ACW, similarly he turns 80° CW  Then he turns 30\' ACW at last he turns 15° CW. In which direction he will face then ?',
          fontSize: 16.sp,
          textColor: ColorConstants.greyColor27,
        ),
        Padding(
          padding: EdgeInsets.symmetric(vertical: 8.h),
          child: Image.asset(
            PngConstants.directionSense3,
            width: 150.w,
          ),
        ),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Flexible(
              child: RichText(
                text: TextSpan(
                  text: 'Here, Sum of CW angles.\n',
                  style: getSemiBoldStyle(
                    color: ColorConstants.greyColor27,
                    fontSize: 14.sp,
                  ),
                  children: [
                    TextSpan(
                      text: '=(50+80+15) CW\n =140°',
                      style: getRegularStyle(
                        fontSize: 14.sp,
                        color: ColorConstants.greyColor27,
                      ),
                    ),
                  ],
                ),
              ),
            ),
            SizedBox(
              width: 5.w,
            ),
            Flexible(
              child: RichText(
                text: TextSpan(
                  text: 'Sum of ACW angles.\n',
                  style: getSemiBoldStyle(
                    color: ColorConstants.greyColor27,
                    fontSize: 14.sp,
                  ),
                  children: [
                    TextSpan(
                      text: '=(70+30) ACW\n =100°',
                      style: getRegularStyle(
                        fontSize: 14.sp,
                        color: ColorConstants.greyColor27,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
        Flexible(
          child: RichText(
            text: TextSpan(
              text: 'Difference=145-100\n',
              style: getSemiBoldStyle(
                color: ColorConstants.greyColor27,
                fontSize: 14.sp,
              ),
              children: [
                TextSpan(
                  text: '=45°',
                  style: getRegularStyle(
                    fontSize: 14.sp,
                    color: ColorConstants.greyColor27,
                  ),
                ),
              ],
            ),
          ),
        ),
        SizedBox(
          height: 14.h,
        ),
      ];
    } else if (title.toLowerCase() == 'trick 4') {
      dynamicChildrenList.insert(
        1,
        Padding(
          padding: EdgeInsets.symmetric(vertical: 8.0.h),
          child: Image.asset(
            PngConstants.directionSense5,
            width: 190.w,
          ),
        ),
      );
      dynamicChildrenList.insert(
        2,
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Flexible(
              child: RichText(
                text: TextSpan(
                  text: 'Here, From the figure.\n',
                  style: getSemiBoldStyle(
                    color: ColorConstants.greyColor27,
                    fontSize: 14.sp,
                  ),
                  children: [
                    TextSpan(
                      text:
                          'QU=RS=2km\nTS= 9 km\nQR= 5km = US\nTU= (9-5) km = 4km',
                      style: getRegularStyle(
                        fontSize: 14.sp,
                        color: ColorConstants.greyColor27,
                      ),
                    ),
                  ],
                ),
              ),
            ),
            Flexible(
              child: RichText(
                text: TextSpan(
                  text: 'In rt ∆ PUT.\n',
                  style: getSemiBoldStyle(
                    color: ColorConstants.greyColor27,
                    fontSize: 14.sp,
                  ),
                  children: [
                    TextSpan(
                      text:
                          'PT²= PU² + UT²\nPT² = (PQ + QU)² + (UT)²\nPT² = (1 + 2)² + (4)²\nPT²= 3² + 4²\nPT= √25 =5 km',
                      style: getRegularStyle(
                        fontSize: 14.sp,
                        color: ColorConstants.greyColor27,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      );
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: dynamicChildrenList,
    );
  }
}
