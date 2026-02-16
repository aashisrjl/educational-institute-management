import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class LogicalDiagramScreen extends StatelessWidget {
  const LogicalDiagramScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Logical Diagram',
      child: SizedBox(
        height: MediaQuery.of(context).size.height,
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              GenericText(
                text: 'Counting squares',
                isSemiBold: true,
                fontSize: 16.sp,
                hasLineHeight: false,
              ),
              SizedBox(
                height: 16.h,
              ),
              Image.asset(
                PngConstants.countingSquares1,
                width: 165.r,
                height: 165.r,
              ),
              RichText(
                text: TextSpan(
                  children: [
                    TextSpan(
                      text: 'Case I: ',
                      style: getSemiBoldStyle(
                        fontSize: 16.sp,
                        color: ColorConstants.greyColor27,
                      ),
                    ),
                    TextSpan(
                      text: 'If x rows = columns (i.e length = breadth).',
                      style: getSemiBoldStyle(
                        fontSize: 16.sp,
                        color: ColorConstants.greyTextColor36,
                      ),
                    ),
                  ],
                ),
              ),
              GenericText(
                text:
                    'Let No. of rows = No. 1 column = n \nHere, number of rows = 3 number A columns=3\ni.e., R=C=3.\nNumber of squares = 3² +2² + 1² = 9+4+1= 14',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 12.h,
              ),
              RichText(
                text: TextSpan(
                  children: [
                    TextSpan(
                      text: 'Case II: ',
                      style: getSemiBoldStyle(
                        fontSize: 16.sp,
                        color: ColorConstants.greyColor27,
                      ),
                    ),
                    TextSpan(
                      text: 'If rows ≠ Columns (i.e., l ≠ b & R ≠ C) or',
                      style: getSemiBoldStyle(
                        fontSize: 16.sp,
                        color: ColorConstants.greyTextColor36,
                      ),
                    ),
                  ],
                ),
              ),
              GenericText(
                text:
                    'In this case, take reference of smaller one among rows and columns. Suppose n is the least value among rows and columns.Then Number of Square = 2 + ( − 1)2 + ⋯ + 12 + [( − 1) + ⋯ 1]  (Difference of rows & column)',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 10.h,
              ),
              GenericText(
                text: 'Note: Difference is always positive.',
                fontSize: 12.sp,
                textColor: ColorConstants.greyColor45,
                hasLineHeight: false,
                isItalic: true,
              ),
              SizedBox(
                height: 16.h,
              ),
              //  Example 1
              Container(
                width: double.infinity,
                padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 14.h),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(7.r),
                  color: ColorConstants.lightPrimaryColor,
                ),
                child: GenericText(
                  text: 'Example',
                  fontSize: 14.sp,
                  isBold: true,
                  hasLineHeight: false,
                  textColor: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(
                height: 14.h,
              ),
              Image.asset(
                PngConstants.countingSquares2,
                width: 165.w,
                height: 99.h,
              ),
              SizedBox(
                height: 12.h,
              ),
              GenericText(
                text:
                    'Here,\nNo. of rows = 3\nNo. of columns = 6\nSince, R ≠ C. and no. of rows is least.\nThen, Number of Squares\n= 3²+2² +1² + (3+2+1) X (6-3)\n= 9+ 4+1 + 6x3\n= 14+18\n= 32',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 28.h,
              ),
              GenericText(
                text: 'Counting rectangles/parallelogram',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor9,
                isSemiBold: true,
              ),
              SizedBox(
                height: 12.h,
              ),
              GenericText(
                text:
                    'For both cases, either R=C or R ≠ C. Number of rectangle / parallelograms',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 14.h,
              ),
              Image.asset(
                PngConstants.countingSquares2_1,
                width: 289.w,
                height: 44.h,
              ),
              //  Example 2
              Container(
                width: double.infinity,
                padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 14.h),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(7.r),
                  color: ColorConstants.lightPrimaryColor,
                ),
                child: GenericText(
                  text: 'Example',
                  fontSize: 14.sp,
                  isBold: true,
                  hasLineHeight: false,
                  textColor: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(
                height: 14.h,
              ),
              Image.asset(
                PngConstants.countingSquares3,
                width: 165.w,
                height: 76.h,
              ),
              SizedBox(
                height: 12.h,
              ),
              GenericText(
                text:
                    'Here, No. of rows = 3 No. of columns = 4 Number of parallelogram / rectangles',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 8.h,
              ),
              CustomSVGPicture.asset(
                SvgConstants.countingSquares3_2,
                width: 256.w,
              ),
              SizedBox(
                height: 28.h,
              ),
              GenericText(
                text: 'Counting Triangle',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor9,
                isSemiBold: true,
              ),
              SizedBox(
                height: 12.h,
              ),
              Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Container(
                    decoration: const BoxDecoration(
                      color: ColorConstants.primaryColor,
                      shape: BoxShape.circle,
                    ),
                    width: 8.r,
                    height: 8.r,
                  ),
                  SizedBox(
                    width: 8.w,
                  ),
                  Expanded(
                    child: GenericText(
                      text: 'Type 1',
                      fontSize: 16.sp,
                      textColor: ColorConstants.greyColor27,
                      hasLineHeight: false,
                      isBold: true,
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 12.h,
              ),
              CustomSVGPicture.asset(
                SvgConstants.countingSquares3_3,
                height: 50.h,
                width: 256.w,
              ),
              SizedBox(
                height: 8.h,
              ),
              GenericText(
                text: 'where n = number of slanting lines without baseline.',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 16.h,
              ),

              //  Example 3

              Container(
                width: double.infinity,
                padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 14.h),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(7.r),
                  color: ColorConstants.lightPrimaryColor,
                ),
                child: GenericText(
                  text: 'Example',
                  fontSize: 14.sp,
                  isBold: true,
                  hasLineHeight: false,
                  textColor: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(
                height: 14.h,
              ),
              Image.asset(
                PngConstants.countingSquares4,
                width: 152.w,
                height: 130.h,
              ),
              SizedBox(
                height: 16.h,
              ),
              CustomSVGPicture.asset(
                SvgConstants.countingSquares4_2,
                width: 285.w,
                height: 86.h,
              ),
              SizedBox(
                height: 28.h,
              ),

              Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Container(
                    decoration: const BoxDecoration(
                      color: ColorConstants.primaryColor,
                      shape: BoxShape.circle,
                    ),
                    width: 8.r,
                    height: 8.r,
                  ),
                  SizedBox(
                    width: 8.w,
                  ),
                  Expanded(
                    child: GenericText(
                      text: 'Type 2',
                      fontSize: 16.sp,
                      textColor: ColorConstants.greyColor27,
                      hasLineHeight: false,
                      isBold: true,
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 12.h,
              ),
              GenericText(
                text:
                    'No. of triangles = 3n\nwhere \'n\' is the no. of dots in the vertical line except of base line.',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 16.h,
              ),
              // Example 4
              Container(
                width: double.infinity,
                padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 14.h),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(7.r),
                  color: ColorConstants.lightPrimaryColor,
                ),
                child: GenericText(
                  text: 'Example',
                  fontSize: 14.sp,
                  isBold: true,
                  hasLineHeight: false,
                  textColor: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(
                height: 14.h,
              ),
              Image.asset(
                PngConstants.countingSquares5,
                width: 152.w,
                height: 130.h,
              ),
              SizedBox(
                height: 16.h,
              ),
              GenericText(
                text: 'No. of dots = 3 \nNo. of triangle = 3n = 3 x 3 = 9',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 28.h,
              ),

              Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Container(
                    decoration: const BoxDecoration(
                      color: ColorConstants.primaryColor,
                      shape: BoxShape.circle,
                    ),
                    width: 8.r,
                    height: 8.r,
                  ),
                  SizedBox(
                    width: 8.w,
                  ),
                  Expanded(
                    child: GenericText(
                      text: 'Type 3 (When Triangle inside: Triangle)',
                      fontSize: 16.sp,
                      textColor: ColorConstants.greyColor27,
                      hasLineHeight: false,
                      isBold: true,
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 12.h,
              ),
              GenericText(
                text:
                    'Number of triangles = 4n-3\nwhere \'n\' is the number of triangles.',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 16.h,
              ),

              // Example 5
              Container(
                width: double.infinity,
                padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 14.h),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(7.r),
                  color: ColorConstants.lightPrimaryColor,
                ),
                child: GenericText(
                  text: 'Example',
                  fontSize: 14.sp,
                  isBold: true,
                  hasLineHeight: false,
                  textColor: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(
                height: 14.h,
              ),
              Image.asset(
                PngConstants.countingSquares6,
                width: 166.w,
                height: 144.h,
              ),
              SizedBox(
                height: 16.h,
              ),
              GenericText(
                text: 'Here, n = 3\nNo of triangles = 4n - 3 = 4 x 3 - 3 = 9',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 28.h,
              ),

              Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Container(
                    decoration: const BoxDecoration(
                      color: ColorConstants.primaryColor,
                      shape: BoxShape.circle,
                    ),
                    width: 8.r,
                    height: 8.r,
                  ),
                  SizedBox(
                    width: 8.w,
                  ),
                  Expanded(
                    child: GenericText(
                      text: 'Type 6',
                      fontSize: 16.sp,
                      textColor: ColorConstants.greyColor27,
                      hasLineHeight: false,
                      isBold: true,
                    ),
                  ),
                ],
              ),
              GenericText(
                text: 'Case I, when no. of dots is even.',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor18,
                isBold: true,
              ),
              SizedBox(
                height: 12.h,
              ),
              Image.asset(
                PngConstants.countingSquares6_2,
                width: 207.w,
                height: 38.h,
              ),

              GenericText(
                text: 'Note: Count the dots of only one Side.',
                fontSize: 12.sp,
                textColor: ColorConstants.greyColor45,
                hasLineHeight: false,
                isItalic: true,
              ),
              SizedBox(
                height: 16.h,
              ),

              // Example 6
              Container(
                width: double.infinity,
                padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 14.h),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(7.r),
                  color: ColorConstants.lightPrimaryColor,
                ),
                child: GenericText(
                  text: 'Example',
                  fontSize: 14.sp,
                  isBold: true,
                  hasLineHeight: false,
                  textColor: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(
                height: 14.h,
              ),
              Image.asset(
                PngConstants.countingSquares8,
                width: 166.w,
                height: 144.h,
              ),
              SizedBox(
                height: 16.h,
              ),
              GenericText(
                text: 'Here, n = 4\nNo of triangles = 4n - 3 = 4 x 3 - 3 = 9',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor27,
              ),
              SizedBox(
                height: 20.h,
              ),

              GenericText(
                text: 'Case II, when no. of dots is odd.',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor18,
                isBold: true,
              ),
              SizedBox(
                height: 12.h,
              ),
              Image.asset(
                PngConstants.countingSquares8_2,
                width: 222.w,
                height: 34.h,
              ),

              SizedBox(
                height: 16.h,
              ),
              // Example 7
              Container(
                width: double.infinity,
                padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 14.h),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(7.r),
                  color: ColorConstants.lightPrimaryColor,
                ),
                child: GenericText(
                  text: 'Example',
                  fontSize: 14.sp,
                  isBold: true,
                  hasLineHeight: false,
                  textColor: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(
                height: 14.h,
              ),
              Image.asset(
                PngConstants.countingSquares7,
                width: 152.w,
                height: 124.h,
              ),
              SizedBox(
                height: 16.h,
              ),
              Image.asset(
                PngConstants.countingSquares7_2,
                width: 239.w,
                height: 94.h,
              ),

              GenericText(
                text: 'Special Diagram for triangle related',
                fontSize: 16.sp,
                textColor: ColorConstants.greyColor18,
                isBold: true,
              ),
              SizedBox(
                height: 16.h,
              ),
              Row(
                children: [
                  Expanded(
                    child: Image.asset(
                      PngConstants.countingSquares9,
                      width: 129.w,
                      height: 70.h,
                    ),
                  ),
                  Expanded(
                    child: GenericText(
                      text: 'Number of triangles = 8',
                      fontSize: 14.sp,
                      textColor: ColorConstants.greyColor18,
                      isMedium: true,
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 24.h,
              ),
              Row(
                children: [
                  Expanded(
                    child: Image.asset(
                      PngConstants.countingSquares10,
                      width: 129.w,
                      height: 123.h,
                    ),
                  ),
                  Expanded(
                    child: GenericText(
                      text: 'Number of triangles = 8',
                      fontSize: 14.sp,
                      textColor: ColorConstants.greyColor18,
                      isMedium: true,
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 24.h,
              ),
              Row(
                children: [
                  Expanded(
                    child: Image.asset(
                      PngConstants.countingSquares11,
                      width: 129.w,
                      height: 114.h,
                    ),
                  ),
                  Expanded(
                    child: GenericText(
                      text: 'Number of triangles = 10',
                      fontSize: 14.sp,
                      textColor: ColorConstants.greyColor18,
                      isMedium: true,
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 24.h,
              ),
              SizedBox(
                height: 16.h,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
