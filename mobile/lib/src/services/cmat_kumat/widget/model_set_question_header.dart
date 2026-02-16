import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/services/cmat_kumat/controller/timer_controller.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_text.dart';

class ModelSetQuestionHeader extends StatelessWidget {
  final String title;
  const ModelSetQuestionHeader({
    super.key,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    TimerController timerController = Get.put(
      TimerController(
        context: context,
      ),
    );

    return Container(
      width: MediaQuery.of(context).size.width,
      padding: EdgeInsets.symmetric(
        vertical: 20.h,
        horizontal: 20.w,
      ),
      decoration: const BoxDecoration(
        color: ColorConstants.whiteColor,
        boxShadow: [
          BoxShadow(
            color: Color(0xffCACACA),
            offset: Offset(0, 3),
            spreadRadius: -3,
            blurRadius: 6,
          ),
        ],
      ),
      child: Row(
        children: [
          GenericText(
            text: title,
            fontSize: 14,
            textColor: ColorConstants.greyColor9,
            isSemiBold: true,
          ),
          const Spacer(),
          const GenericText(
            text: 'Total marks: 100',
            fontSize: 12,
            isBold: true,
            textColor: ColorConstants.primaryColor,
          ),
          SizedBox(width: 12.w),
          Icon(
            Icons.access_time_filled,
            color: ColorConstants.primaryColor,
            size: 16.h,
          ),
          SizedBox(width: 6.w),
          timerController.obx(
            (state) => GenericText(
              text: state.toString(),
              fontSize: 12,
              isBold: true,
              textColor: ColorConstants.primaryColor,
            ),
            onLoading: Center(
              child: LoadingAnimationWidget.loadingAnimation(
                color: ColorConstants.primaryColor,
                size: 15.h,
              ),
            ),
            onError: (error) => const Center(
              child: GenericText(
                text: 'Ops!! Something Went Wrong.',
                fontSize: 16,
                isMedium: true,
              ),
            ),
          )
        ],
      ),
    );
  }
}
