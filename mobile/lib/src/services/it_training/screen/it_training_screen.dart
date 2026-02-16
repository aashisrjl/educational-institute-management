import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/advertisement_slider/controller/advertisement_controller.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/custom_carousel_slider.dart';
import 'package:sikai/src/services/cmat_kumat/controller/course_service_controller.dart';
import 'package:sikai/src/services/controller/service_by_id_controller.dart';
import 'package:sikai/src/services/it_training/screen/it_subject_screen.dart';
import 'package:sikai/src/services/it_training/widget/it_bulletin.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

List<String> subjectList = [
  'Python',
  'Data Science',
  'Java',
  'QA',
  'UI/UX',
  'Digital Marketing',
  'React,' 'Laravel'
];

class ItTrainingScreen extends StatelessWidget {
  final int id;
  const ItTrainingScreen({
    super.key,
    required this.id,
  });

  @override
  Widget build(BuildContext context) {
    AdvertisementController advertisementController =
        Get.put(AdvertisementController());
    ServiceByIdController serviceByIdController =
        Get.put(ServiceByIdController(serviceId: id));
    CourseServiceController courseByServiceIdController =
        Get.put(CourseServiceController(serviceId: id));
    return GenericScaffold(
      willPopScope: () async {
        await Get.delete<ServiceByIdController>();
        await Get.delete<AdvertisementController>();
        await Get.delete<CourseServiceController>();
        return Future.value(true);
      },
      getxController: () async {
        await Get.delete<ServiceByIdController>();
        await Get.delete<AdvertisementController>();
        await Get.delete<CourseServiceController>();
        if (context.mounted) {
          Navigator.pop(context);
        }
      },
      appBarTitle: 'IT Training',
      child: SingleChildScrollView(
        physics: const AlwaysScrollableScrollPhysics(),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Obx(
              () => advertisementController.advertisementITModel.value.data !=
                          null &&
                      advertisementController
                          .advertisementITModel.value.data!.isNotEmpty
                  ? Column(
                      children: [
                        CustomCarosuelSlider(
                          customAdvertisements: advertisementController
                              .advertisementITModel.value.data!,
                        ),
                        SizedBox(height: 24.h),
                      ],
                    )
                  : const SizedBox.shrink(),
            ),
            serviceByIdController.obx(
              (state) => GenericText(
                text: state?.first.description ?? 'N/a',
                hasOnTap: true,
                fontSize: 14,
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
            SizedBox(height: 24.h),
            const Align(
              alignment: Alignment.centerLeft,
              child: GenericText(
                text: 'Our Subjects',
                textColor: ColorConstants.greyColor9,
                fontSize: 14,
                isMedium: true,
              ),
            ),
            SizedBox(height: 20.h),
            courseByServiceIdController.obx(
              (state) => ListView.separated(
                physics: const NeverScrollableScrollPhysics(),
                itemBuilder: (context, index) => ItBulletin(
                  hasBorder: true,
                  title: state?[index].name ?? 'N/a',
                  thumbnail: state?[index].thumbnail,
                  onTap: () {
                    navigate(
                      context,
                      ItSubjectScreen(
                        id: (state?[index].id ?? '-1').toString(),
                        title: state?[index].name ?? 'N/a',
                        description: state?[index].description ?? 'N/a',
                        serviceId: id,
                      ),
                    );
                  },
                ),
                separatorBuilder: (context, index) => SizedBox(
                  height: 15.h,
                ),
                itemCount: state?.length ?? 0,
                shrinkWrap: true,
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
            SizedBox(
              height: 10.h,
            ),
          ],
        ),
      ),
    );
  }
}
