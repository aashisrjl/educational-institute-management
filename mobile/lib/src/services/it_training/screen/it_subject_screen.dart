import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/services/cmat_kumat/controller/it_training_courses_controller.dart';
import 'package:sikai/src/services/widgets/get_connect_widget.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/url_launcher.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

List<String> modulesList = [
  'santium ',
  'eaque ipsa qua',
  'sbeatae',
  'sm voluptate',
  'aam voluptatem quia',
  'scto beatae vitae',
  'santtotam'
];

class ItSubjectScreen extends StatefulWidget {
  final String title;
  final String description;
  final String id;
  final int serviceId;
  const ItSubjectScreen({
    super.key,
    required this.title,
    required this.description,
    required this.id,
    required this.serviceId,
  });

  @override
  State<ItSubjectScreen> createState() => _ItSubjectScreenState();
}

class _ItSubjectScreenState extends State<ItSubjectScreen> {
  late final ITTrainingCoursesController iTcourseController;
  @override
  void initState() {
    super.initState();
    iTcourseController =
        Get.put(ITTrainingCoursesController(courseId: widget.id));
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: true,
      onPopInvoked: (_) async {
        Get.delete<ITTrainingCoursesController>();

      },
      child: Scaffold(
        backgroundColor: ColorConstants.whiteColor,
        appBar: AppBar(
          backgroundColor: ColorConstants.primaryColor,
          title: Text(
            widget.title,
            style: getMediumStyle(
              fontSize: 16.sp,
              color: ColorConstants.whiteColor,
            ),
          ),
        ),
        body: SingleChildScrollView(
          child: iTcourseController.obx(
            (state) => Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Padding(
                  padding: EdgeInsets.symmetric(horizontal: 20.w),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      SizedBox(
                        height: 20.h,
                      ),
                      HtmlWidget(
                        state?.first.description ?? 'N/a',
                        textStyle: getRegularStyle(
                          fontSize: 14.sp,
                          color: ColorConstants.greyTextColor36,
                        ),
                        onLoadingBuilder: (context, element, loadingProgress) =>
                            Center(
                          child: LoadingAnimationWidget.loadingAnimation(
                            color: ColorConstants.primaryColor,
                            size: 50.h,
                          ),
                        ),
                      ),
                      GestureDetector(
                        onTap: () async {
                          Uri? url = Uri.tryParse(
                            state?.first.courseLink ?? 'N/a',
                          );

                          if (url != null) {
                            await launchInBrowser(url);
                          }
                        },
                        child: GenericText(
                          text: state?.first.courseLink ?? 'N/a',
                          fontSize: 14.sp,
                          textColor: ColorConstants.primaryColor,
                        ),
                      ),
                      // RichText(
                      //   text: TextSpan(
                      //     text: parse(state?.first.description ?? 'N/a')
                      //         .body
                      //         ?.text,
                      //     style: getRegularStyle(
                      //       fontSize: 14.sp,
                      //       color: ColorConstants.greyTextColor36,
                      //     ),
                      //     children: [
                      //       TextSpan(
                      //         text: state?.first.courseLink ?? 'N/a',
                      //         style: getRegularStyle(
                      //           fontSize: 14.sp,
                      //           color: ColorConstants.primaryColor,
                      //         ),
                      //         recognizer: TapGestureRecognizer()
                      //           ..onTap = () async {
                      //             Uri? url = Uri.tryParse(
                      //               state?.first.courseLink ?? 'N/a',
                      //             );

                      //             if (url != null) {
                      //               await launchInBrowser(url);
                      //             }
                      //           },
                      //       ),
                      //     ],
                      //   ),
                      // ),

                      SizedBox(height: 24.h),
                      // const Align(
                      //   alignment: Alignment.centerLeft,
                      //   child: GenericText(
                      //     text: 'Modules',
                      //     textColor: ColorConstants.greyColor9,
                      //     fontSize: 14,
                      //     isMedium: true,
                      //   ),
                      // ),

                      // SizedBox(height: 16.h),
                      // ListView.separated(
                      //   physics: const NeverScrollableScrollPhysics(),
                      //   itemBuilder: (context, index) => ItBulletin(
                      //     hasBorder: false,
                      //     padding: EdgeInsets.zero,
                      //     title: modulesList[index],
                      //   ),
                      //   separatorBuilder: (context, index) => SizedBox(
                      //     height: 15.h,
                      //   ),
                      //   itemCount: modulesList.length,
                      //   shrinkWrap: true,
                      // )
                    ],
                  ),
                ),
                SizedBox(
                  height: 9.h,
                ),
                GetConnectedWidget(
                  serviceId: widget.serviceId,
                ),
              ],
            ),
            onLoading: Center(
              child: LoadingAnimationWidget.loadingAnimation(
                color: ColorConstants.primaryColor,
                size: 50.h,
              ),
            ),
            onEmpty: const EmptyStateWidget(),
            onError: (error) => const ErrorStateWidget(),
          ),
        ),
      ),
    );
  }
}
