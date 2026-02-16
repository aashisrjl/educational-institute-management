import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/menus/faq/controller/faq_controller.dart';
import 'package:sikai/src/menus/faq/widget/faq_widget.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class FaqScreen extends StatelessWidget {
  const FaqScreen({super.key});

  @override
  Widget build(BuildContext context) {
    FaqController faqController = Get.put(FaqController());
    return RefreshIndicator(
      onRefresh: () async {
        await faqController.faq();
      },
      child: GenericScaffold(
        willPopScope: () async {
          await Get.delete<FaqController>();
          return Future.value(true);
        },
        getxController: () async {
          await Get.delete<FaqController>();
          if (context.mounted) {
            Navigator.pop(context);
          }
        },
        appBarTitle: 'FAQs',
        child: faqController.obx(
          (faqState) {
            return SingleChildScrollView(
              physics: const AlwaysScrollableScrollPhysics(),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: faqState!.map((e) {
                  return Padding(
                    padding: EdgeInsets.only(bottom: 10.h),
                    child: FaqWidget(
                      answer: e.answer.toString(),
                      question: e.question.toString(),
                    ),
                  );
                }).toList(),
                // [
                //   FaqWidget(),
                // SizedBox(height: 23.h),
                // DecoratedBox(
                //   decoration: const BoxDecoration(
                //     border: Border(
                //       bottom: BorderSide(
                //         width: 1.0,
                //         color: ColorConstants.greyColor91,
                //       ),
                //     ),
                //   ),
                //   child: ExpansionTile(
                //     shape: Border.all(color: Colors.transparent),
                //     title: Row(
                //       children: [
                //         Icon(
                //           Icons.circle,
                //           color: Colors.blue,
                //           size: 8.w,
                //         ),
                //         SizedBox(width: 12.w),
                //         Flexible(
                //           child: Text(
                //             'Lorem olor sit ame?',
                //             style: getRegularStyle(
                //               fontSize: 14,
                //               color: ColorConstants.greyTextColor36,
                //             ),
                //           ),
                //         ),
                //       ],
                //     ),
                //     tilePadding: EdgeInsets.zero,
                //     childrenPadding: EdgeInsets.symmetric(
                //       vertical: 16.h,
                //       horizontal: 12.w,
                //     ),
                //     children: [
                //       Text(
                //         'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit au',
                //         style: getRegularStyle(
                //           fontSize: 14,
                //           color: ColorConstants.greyTextColor36,
                //         ),
                //       ),
                //     ],
                //   ),
                // ),
                // ],
              ),
            );
          },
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
    );
  }
}
