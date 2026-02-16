import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class GenericExpansionTileType2 extends StatefulWidget {
  final String title;
  final List<Widget> children;
  const GenericExpansionTileType2({
    super.key,
    required this.title,
    required this.children,
  });

  @override
  State<GenericExpansionTileType2> createState() =>
      _GenericExpansionTileType2State();
}

class _GenericExpansionTileType2State extends State<GenericExpansionTileType2>
    with SingleTickerProviderStateMixin {
  late AnimationController? _controller;
  bool isExpanded = false;

  @override
  void initState() {
    _controller = AnimationController(
      duration: const Duration(milliseconds: 200),
      vsync: this,
    );
    super.initState();
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Theme(
      data: ThemeData(
        splashColor: Colors.transparent,
        hoverColor: Colors.transparent,
        highlightColor: Colors.transparent,
        dividerColor: Colors.transparent,
        expansionTileTheme: const ExpansionTileThemeData(
          backgroundColor: Colors.transparent,
          collapsedBackgroundColor: Colors.transparent,
        ),
      ),
      child: DecoratedBox(
        decoration: BoxDecoration(
          border: Border.all(
            color: isExpanded
                ? ColorConstants.lightPrimaryColor
                : ColorConstants.containerColor,
            width: 1.sp,
          ),
          borderRadius: BorderRadius.circular(
            8.r,
          ),
          color: isExpanded
              ? ColorConstants.lightPrimaryColor
              : ColorConstants.tileBorderColor,
        ),
        child: ExpansionTile(
          expandedAlignment: Alignment.topLeft,
          tilePadding: EdgeInsets.symmetric(horizontal: 19.5.w),
          childrenPadding: EdgeInsets.symmetric(horizontal: 19.5.w),
          onExpansionChanged: (value) {
            isExpanded = value;
            if (value) {
              _controller?.forward();
            } else {
              _controller?.reverse();
            }
            setState(() {});
          },
          trailing: RotationTransition(
            turns: Tween(begin: 0.0, end: .5).animate(_controller!),
            child: RotatedBox(
              quarterTurns: 0,
              child: CustomSVGPicture.asset(
                SvgConstants.dropdownIcon,
                color: isExpanded
                    ? ColorConstants.primaryColor
                    : ColorConstants.greyTextColor2,
              ),
            ),
          ),
          title: GenericText(
            text: widget.title,
            hasLineHeight: false,
            fontSize: 14.sp,
            isBold: isExpanded,
            textColor: !isExpanded
                ? ColorConstants.blackColor
                : ColorConstants.primaryColor,
          ),
          children: widget.children,
        ),
      ),
    );
  }
}
    // ExpansionTileItem(
    //         onExpansionChanged: (value) {
    //           if (value) {
    //             _controller?.forward();
    //           } else {
    //             _controller?.reverse();
    //           }
    //         },
    //         borderRadius: BorderRadius.circular(8.r),
    //         isHasTrailing: false,
    //         tilePadding: EdgeInsets.zero,
    //         childrenPadding: EdgeInsets.symmetric(horizontal: 1.w),
    //         backgroundColor: Colors.transparent,
    //         isHasTopBorder: false,
    //         isHasBottomBorder: false,
    //         isHasLeftBorder: false,
    //         isHasRightBorder: false,
    //         title: Container(
    //           height: 52.h,
    //           padding: EdgeInsets.symmetric(
    //             horizontal: 18.w,
    //           ),
    //           decoration: BoxDecoration(
    //             border: Border.all(
    //               color: ColorConstants.gretColor82,
    //               width: 1.sp,
    //             ),
    //             borderRadius: BorderRadius.circular(
    //               8.r,
    //             ),
    //             color: ColorConstants.tileBorderColor,
    //           ),
    //           child: Align(
    //             alignment: Alignment.centerLeft,
    //             child: Row(
    //               children: [
    //                 GenericText(
    //                   text: widget.title,
    //                   hasLineHeight: false,
    //                   fontSize: 14.sp,
    //                 ),
    //                 const Spacer(),
    //                 RotationTransition(
    //                   turns: Tween(begin: 0.0, end: .5).animate(_controller!),
    //                   child: RotatedBox(
    //                     quarterTurns: 0,
    //                     child: CustomSVGPicture.asset(
    //                       SvgConstants.dropdownIcon,
    //                       color: ColorConstants.greyTextColor2,
    //                     ),
    //                   ),
    //                 )
    //               ],
    //             ),
    //           ),
    //         ),
    //         expendedBorderColor: Colors.transparent,
    //         children: [
    //           Visibility(
    //             visible: widget.children.isNotEmpty,
    //             child: SizedBox(
    //               height: 20.h,
    //             ),
    //           ),
    //           ...widget.children,
    //         ],
    //       )
      
