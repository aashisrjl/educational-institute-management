import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/controller/passage_completion_comprehension_controller.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/passage_comprehension_completion_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/passage_comprehensions/passage_screen.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class PassageComprehension extends StatefulWidget {
  final String title;
  final int id;
  const PassageComprehension({
    super.key,
    required this.title,
    required this.id,
  });

  @override
  State<PassageComprehension> createState() => _PassageComprehensionState();
}

class _PassageComprehensionState extends State<PassageComprehension> {
  late final PassageController passageController;
  @override
  void initState() {
    super.initState();
    passageController = Get.put(PassageController());
    passageController.getPassage(subjectId: widget.id);
  }

  @override
  void dispose() {
    Get.delete<PassageController>();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      child: passageController.obx(
        (state) => Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            GenericText(
              text: state?.first.description ?? 'N/a',
              fontSize: 16.sp,
              textColor: ColorConstants.greyTextColor36,
              textAlign: TextAlign.justify,
            ),
            SizedBox(
              height: 24.h,
            ),
            ListView.separated(
              physics: const NeverScrollableScrollPhysics(),
              shrinkWrap: true,
              itemBuilder: (context, index) => DecoratedBox(
                decoration: BoxDecoration(
                  border: Border.all(
                    color: ColorConstants.whiteColotShade2,
                    width: 1.sp,
                  ),
                  borderRadius: BorderRadius.circular(
                    8.r,
                  ),
                ),
                child: ListTile(
                  onTap: () {
                    navigate(
                      context,
                      PassageScreen(
                        title: widget.title,
                        passage: state?.first.passageList?[index] ??
                            [] as PassageList,
                      ),
                    );
                  },
                  trailing: RotatedBox(
                    quarterTurns: 3,
                    child: CustomSVGPicture.asset(
                      SvgConstants.dropdownIcon,
                      color: ColorConstants.greyTextColor2,
                      height: 8.sp,
                    ),
                  ),
                  contentPadding: EdgeInsets.symmetric(
                    horizontal: 19.w,
                  ),
                  tileColor: ColorConstants.containerColor,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(
                      8.r,
                    ),
                  ),
                  title: GenericText(
                    text: state?.first.passageList?[index].passage ?? 'N/a',
                    fontSize: 14.sp,
                    hasLineHeight: false,
                  ),
                ),
              ),
              separatorBuilder: (context, index) => SizedBox(
                height: 16.h,
              ),
              itemCount: state?.first.passageList?.length ?? 0,
            ),
            SizedBox(
              height: 24.h,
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
    );
  }
}
