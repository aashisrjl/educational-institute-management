import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/services/cmat_kumat/controller/timer_controller.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_text.dart';

class IndividualQuestionHeader extends StatefulWidget {
  const IndividualQuestionHeader({
    super.key,
    required this.title,
  });
  final String title;

  @override
  State<IndividualQuestionHeader> createState() =>
      _IndividualQuestionHeaderState();
}

class _IndividualQuestionHeaderState extends State<IndividualQuestionHeader> {
  late final TimerController _timerController;
  @override
  void initState() {
    super.initState();
    _timerController = Get.put(TimerController(context: context));
  }

  @override
  Widget build(BuildContext context) {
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
            text: widget.title,
            fontSize: 14,
            textColor: ColorConstants.primaryColor,
            isSemiBold: true,
          ),
          const Spacer(),
          SizedBox(width: 12.w),
          Icon(
            Icons.access_time_filled,
            color: ColorConstants.primaryColor,
            size: 16.h,
          ),
          SizedBox(width: 6.w),
          _timerController.obx(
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
          ),
        ],
      ),
    );
  }
}
