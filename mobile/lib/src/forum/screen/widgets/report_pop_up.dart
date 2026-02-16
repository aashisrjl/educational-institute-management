import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:hive_flutter/adapters.dart';
import 'package:sikai/common/enums/entity_enum_type.dart';

import '../../../../common/color_constants.dart';
import '../../../../common/enums/report_enum_types.dart';
import '../../../../utils/generic_button.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../controller/report_controller.dart';

class ReportPopUp extends StatefulWidget {
  final int entityId;
  final EntityEnumType entityType;

  static showReportDialog(BuildContext context,
      {required EntityEnumType entityType, required int entityId}) {
    return showDialog(
      context: context,
      builder: (context) => ReportPopUp(
        entityType: entityType,
        entityId: entityId,
      ),
    );
  }

  const ReportPopUp({
    super.key,
    required this.entityType,
    required this.entityId,
  });

  @override
  State<ReportPopUp> createState() => _ReportPopUpState();
}

class _ReportPopUpState extends State<ReportPopUp> {
  final ReportController _reportController = ReportController();

  ReportTypes? reportType;

  @override
  void dispose() {
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          GenericText(
            text: "Report",
            fontSize: 18.sp,
          ),
          IconButton(
            padding: EdgeInsets.zero,
            visualDensity: VisualDensity.compact,
            icon: const Icon(Icons.close_rounded),
            onPressed: () {
              Navigator.pop(context);
            },
            color: ColorConstants.redColor,
          ),
        ],
      ),
      actions: [
        Row(
          mainAxisAlignment: MainAxisAlignment.end,
          children: [
            GenericButton(
              buttonWidth: 50.w,
              buttonHeight: 40.h,
              buttonTitle: "Cancel",
              fontSize: 14.sp,
              buttonColor: ColorConstants.redColor8,
              textColor: ColorConstants.redColor,
              borderColor: Colors.transparent,
              onPressed: () {
                Navigator.pop(context);
              },
            ),
            SizedBox(
              width: 6.w,
            ),
            GenericButton(
              buttonWidth: 50.w,
              buttonHeight: 40.h,
              buttonTitle: "Report",
              fontSize: 14.sp,
              buttonColor: ColorConstants.primaryColor,
              textColor: ColorConstants.whiteColor,
              borderColor: Colors.transparent,
              onPressed: () {
                _reportController.reportForum(
                  entityId: widget.entityId,
                  entityType: widget.entityType.name,
                  reportType: reportType?.mapToUI() ?? "",
                );
              },
            ),
          ],
        ),
        _reportController.obx(
          onLoading: GenericText(
            text: "Reporting....",
            fontSize: 14.sp,
          ),
          onError: (error) {
            Future.delayed(Duration.zero).then((value) {
              if (context.mounted) {
                Navigator.pop(context);
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(
                    behavior: SnackBarBehavior.floating,
                    backgroundColor: ColorConstants.redColor,
                    content: GenericText(
                      text: "Something went wrong",
                      fontSize: 14.sp,
                      textColor: ColorConstants.whiteColor,
                    ),
                  ),
                );
              }
            });

            return const SizedBox();
          },
          onEmpty: const SizedBox.shrink(),
          (state) {
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                behavior: SnackBarBehavior.floating,
                backgroundColor: ColorConstants.greenTextColor,
                content: GenericText(
                  text: "Successfully Reported",
                  fontSize: 14.sp,
                  textColor: ColorConstants.whiteColor,
                ),
              ),
            );
            return const SizedBox.shrink();
          },
        ),
      ],
      content: SizedBox(

        width: ScreenUtil.defaultSize.width,
        child: ListView.builder(
          shrinkWrap: true,
          itemCount: ReportTypes.values.length,
          itemBuilder: (context, index) {
            return RadioListTile<ReportTypes>(
              visualDensity: VisualDensity.compact,
              contentPadding: EdgeInsets.zero,
              materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
              title: GenericText(
                text: ReportTypes.values[index].mapToUI(),
                fontSize: 16.sp,
              ),
              subtitle: GenericText(
                text: ReportTypes.values[index].getDescription(),
                fontSize: 12.sp,
              ),
              value: ReportTypes.values[index],
              groupValue: reportType,
              onChanged: (ReportTypes? value) {
                setState(() {
                  reportType = value;
                });
              },
            );
          },
        ),
      ),
      // content: Column(
      //   mainAxisSize: MainAxisSize.min,
      //   mainAxisAlignment: MainAxisAlignment.start,
      //   crossAxisAlignment: CrossAxisAlignment.start,
      //   children: [
      //     ListView.builder(
      //       // shrinkWrap: true,
      //       itemCount: ReportTypes.values.length,
      //       itemBuilder: (context, index) {
      //
      //         return RadioListTile<ReportTypes>(
      //           visualDensity: VisualDensity.compact,
      //           contentPadding: EdgeInsets.zero,
      //           materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
      //           title: GenericText(
      //             text: ReportTypes.values[index].mapToUI(),
      //             fontSize: 16.sp,
      //           ),
      //           subtitle: GenericText(
      //             text: ReportTypes.values[index].getDescription(),
      //             fontSize: 12.sp,
      //           ),
      //           value: ReportTypes.values[index],
      //           groupValue: reportType,
      //           onChanged: (ReportTypes? value) {
      //             setState(() {
      //               reportType = value;
      //             });
      //           },
      //         );
      //       },
      //     ),
      //     // Row(
      //     //   mainAxisAlignment: MainAxisAlignment.end,
      //     //   children: [
      //     //     GenericButton(
      //     //       buttonWidth: 50.w,
      //     //       buttonHeight: 40.h,
      //     //       buttonTitle: "Cancel",
      //     //       fontSize: 14.sp,
      //     //       buttonColor: ColorConstants.redColor8,
      //     //       textColor: ColorConstants.redColor,
      //     //       borderColor: Colors.transparent,
      //     //       onPressed: () {
      //     //         Navigator.pop(context);
      //     //       },
      //     //     ),
      //     //     SizedBox(
      //     //       width: 6.w,
      //     //     ),
      //     //     GenericButton(
      //     //       buttonWidth: 50.w,
      //     //       buttonHeight: 40.h,
      //     //       buttonTitle: "Report",
      //     //       fontSize: 14.sp,
      //     //       buttonColor: ColorConstants.primaryColor,
      //     //       textColor: ColorConstants.whiteColor,
      //     //       borderColor: Colors.transparent,
      //     //       onPressed: () {
      //     //         _reportController.reportForum(
      //     //           entityId: widget.entityId,
      //     //           entityType: widget.entityType.name,
      //     //           reportType: reportType?.mapToUI() ?? "",
      //     //         );
      //     //       },
      //     //     ),
      //     //   ],
      //     // ),
      //     // _reportController.obx(
      //     //   onLoading: GenericText(
      //     //     text: "Reporting....",
      //     //     fontSize: 14.sp,
      //     //   ),
      //     //   onError: (error) {
      //     //     Future.delayed(Duration.zero).then((value) {
      //     //       if (context.mounted) {
      //     //         Navigator.pop(context);
      //     //         ScaffoldMessenger.of(context).showSnackBar(
      //     //           SnackBar(
      //     //             behavior: SnackBarBehavior.floating,
      //     //             backgroundColor: ColorConstants.redColor,
      //     //             content: GenericText(
      //     //               text: "Something went wrong",
      //     //               fontSize: 14.sp,
      //     //               textColor: ColorConstants.whiteColor,
      //     //             ),
      //     //           ),
      //     //         );
      //     //       }
      //     //     });
      //     //
      //     //     return const SizedBox();
      //     //   },
      //     //   onEmpty: const SizedBox.shrink(),
      //     //   (state) {
      //     //     ScaffoldMessenger.of(context).showSnackBar(
      //     //       SnackBar(
      //     //         behavior: SnackBarBehavior.floating,
      //     //         backgroundColor: ColorConstants.greenTextColor,
      //     //         content: GenericText(
      //     //           text: "Successfully Reported",
      //     //           fontSize: 14.sp,
      //     //           textColor: ColorConstants.whiteColor,
      //     //         ),
      //     //       ),
      //     //     );
      //     //     return const SizedBox.shrink();
      //     //   },
      //     // ),
      //   ],
      // ),
    );
  }
}
