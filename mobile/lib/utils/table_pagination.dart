import 'package:number_paginator/number_paginator.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class TablePagination extends StatelessWidget {
  final int currentIndex;
  final int totalPage;
  final Function(int) onTap;
  const TablePagination({
    super.key,
    required this.currentIndex,
    required this.onTap,
    required this.totalPage,
  });

  @override
  Widget build(BuildContext context) {
    return NumberPaginator(
      numberPages: totalPage,
      onPageChange: (int index) {
        onTap(index + 1);
      },
      // config: NumberPaginatorUIConfig(
      //   height: 50.r,
      //   mainAxisAlignment: MainAxisAlignment.center,
      //   buttonShape: RoundedRectangleBorder(
      //     borderRadius: BorderRadius.circular(8.r),
      //   ),
      //   buttonSelectedForegroundColor: ColorConstants.whiteColor,
      //   buttonUnselectedForegroundColor: ColorConstants.blackColor,
      //   buttonUnselectedBackgroundColor: ColorConstants.whiteColor,
      //   buttonSelectedBackgroundColor: ColorConstants.primaryColor,
      // ),
    );
    // return Row(
    //   mainAxisAlignment: MainAxisAlignment.spaceBetween,
    //   children: [
    //     InkWell(
    //       splashColor: ColorConstants.circularAvatarPrimaryBackgroundColor,
    //       borderRadius: BorderRadius.circular(8.r),
    //       onTap: onPreviousTap,
    //       child: Container(
    //         decoration: BoxDecoration(
    //           color: Colors.transparent,
    //           border: Border.all(
    //             color: ColorConstants.whiteColotShade2,
    //             width: 1.sp,
    //           ),
    //           borderRadius: BorderRadius.circular(
    //             8.r,
    //           ),
    //         ),
    //         padding: EdgeInsets.all(12.r),
    //         child: Icon(
    //           Icons.arrow_back_ios_new_rounded,
    //           size: 15.r,
    //         ),
    //       ),
    //     ),
    //     InkWell(
    //       onTap: onTap,
    //       splashColor: ColorConstants.circularAvatarPrimaryBackgroundColor,
    //       borderRadius: BorderRadius.circular(8.r),
    //       child: Container(
    //         width: 40.r,
    //         height: 40.r,
    //         alignment: Alignment.center,
    //         decoration: BoxDecoration(
    //           color: ColorConstants.primaryColor,
    //           borderRadius: BorderRadius.circular(
    //             8.r,
    //           ),
    //         ),
    //         child: GenericText(
    //           text: currentIndex.toString(),
    //           hasLineHeight: false,
    //           fontSize: 13.sp,
    //           isBold: true,
    //           textColor: ColorConstants.whiteColor,
    //         ),
    //       ),
    //     ),
    //     InkWell(
    //       onTap: onNextTap,
    //       splashColor: ColorConstants.circularAvatarPrimaryBackgroundColor,
    //       borderRadius: BorderRadius.circular(8.r),
    //       child: Container(
    //         decoration: BoxDecoration(
    //           color: Colors.transparent,
    //           border: Border.all(
    //             color: ColorConstants.whiteColotShade2,
    //             width: 1.sp,
    //           ),
    //           borderRadius: BorderRadius.circular(
    //             8.r,
    //           ),
    //         ),
    //         padding: EdgeInsets.all(12.r),
    //         child: Icon(
    //           Icons.arrow_forward_ios_rounded,
    //           size: 15.r,
    //         ),
    //       ),
    //     )
    //   ],
    // );
  }
}
