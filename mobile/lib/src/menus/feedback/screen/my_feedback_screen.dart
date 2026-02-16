import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/menus/feedback/controller/feedback_controller.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class MyFeedBackScreen extends StatefulWidget {
  const MyFeedBackScreen({super.key});

  @override
  State<MyFeedBackScreen> createState() => _MyFeedBackScreenState();
}

class _MyFeedBackScreenState extends State<MyFeedBackScreen> {
  @override
  void dispose() {
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    FeedbackController feedbackController = Get.find();
    return Padding(
      padding: EdgeInsets.only(top: 24.h),
      child: feedbackController.obx(
        (state) => ListView.separated(
          itemBuilder: (context, index) {
            return DecoratedBox(
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(8.r),
                border: Border.all(
                  color: ColorConstants.greyColor77,
                ),
              ),
              child: ExpandableTextWidget(
                text: feedbackController
                        .feedbackModel.value.data?[index].content ??
                    'N/a',
              ),
            );
          },
          separatorBuilder: (context, index) {
            return SizedBox(
              height: 16.h,
            );
          },
          itemCount: feedbackController.feedbackModel.value.data?.length ?? 0,
        ),
        onLoading: Expanded(
          child: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
        ),
        onEmpty: const EmptyStateWidget(),
        onError: (error) => const ErrorStateWidget(),
      ),
    );
  }
}

class ExpandableTextWidget extends StatefulWidget {
  final String text;
  const ExpandableTextWidget({
    super.key,
    required this.text,
  });

  @override
  State<ExpandableTextWidget> createState() => _ExpandableTextWidgetState();
}

class _ExpandableTextWidgetState extends State<ExpandableTextWidget>
    with SingleTickerProviderStateMixin {
  late AnimationController? _controller;
  @override
  void initState() {
    _controller = AnimationController(
      duration: const Duration(milliseconds: 200),
      vsync: this,
    );
    _controller!.addListener(() {
      setState(() {});
    });
    super.initState();
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      builder: (context, child) => child!,
      animation: _controller!,
      child: ListTile(
        onTap: () {
          if ((_controller?.value ?? 0) == 0) {
            _controller?.forward();
          } else {
            _controller?.reverse();
          }
        },
        tileColor: ColorConstants.whiteColor,
        contentPadding: EdgeInsets.all(12.r),
        title: Text(
          widget.text,
          style: getMediumStyle(
            color: ColorConstants.greyTextColor36,
            hasLineHeight: true,
            fontSize: 14.sp,
          ),
          maxLines: ((_controller?.value ?? 0) == 0) ? 1 : null,
          overflow:
              ((_controller?.value ?? 0) == 0) ? TextOverflow.ellipsis : null,
        ),
        dense: true,
        visualDensity: VisualDensity.compact,
        trailing: RotationTransition(
          turns: Tween(begin: 0.0, end: .5).animate(_controller!),
          child: CustomSVGPicture.asset(
            SvgConstants.dropdownIcon,
            color: ColorConstants.greyTextColor36,
            height: 8.sp,
          ),
        ),
      ),
    );
  }
}
