import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/advertisement_slider/controller/advertisement_controller.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/custom_carousel_slider.dart';
import 'package:sikai/src/services/cmat_kumat/cmat/screen/cmat_screen.dart';
import 'package:sikai/src/services/cmat_kumat/controller/course_service_controller.dart';
import 'package:sikai/src/services/cmat_kumat/kumat/screen/kumat_screen.dart';
import 'package:sikai/src/services/cmat_kumat/model/course_model.dart';
import 'package:sikai/src/services/cmat_kumat/widget/cmat_kumat_container.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class CmatKumatScreen extends StatefulWidget {
  final int id;
  const CmatKumatScreen({super.key, required this.id});

  @override
  State<CmatKumatScreen> createState() => _CmatKumatScreenState();
}

class _CmatKumatScreenState extends State<CmatKumatScreen> {
  late AdvertisementController advertisementController;
  late CourseServiceController courseByServiceIdController;
  @override
  void initState() {
    super.initState();
    advertisementController = Get.put(AdvertisementController());
    courseByServiceIdController =
        Get.put(CourseServiceController(serviceId: widget.id));
  }

  @override
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: () async {
        await advertisementController.advertisementcmatkuumat();
      },
      child: GenericScaffold(
        willPopScope: () async {
          await Get.delete<CourseServiceController>();
          return Future.value(true);
        },
        getxController: () async {
          await Get.delete<CourseServiceController>();
          if (context.mounted) {
            Navigator.pop(context);
          }
        },
        appBarTitle: 'TESTS',
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Obx(
                () {
                  return advertisementController
                                  .advertisementCmatKuumatModel.value.data !=
                              null &&
                          advertisementController.advertisementCmatKuumatModel
                              .value.data!.isNotEmpty
                      ? Column(
                          children: [
                            CustomCarosuelSlider(
                              customAdvertisements: advertisementController
                                  .advertisementCmatKuumatModel.value.data!,
                            ),
                            SizedBox(height: 24.h),
                          ],
                        )
                      : const SizedBox.shrink();
                },
              ),
              const GenericText(
                text: 'Select the service you want to explore',
                textColor: ColorConstants.greyColor27,
                fontSize: 15,
                isSemiBold: true,
              ),
              courseByServiceIdController.obx(
                (state) => Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    SizedBox(height: 32.h),
                    CmatKumatContainer(
                      title: 'MOCK TEST',
                      preffixImage: SvgConstants.cmatImage,
                      onTap: () async {
                        var id = await getIdFromService(
                          code: 'ABC123',
                          courseList: state,
                        );
                        if (context.mounted) {
                          navigate(
                            context,
                            CmatScreen(
                              id: id,
                            ),
                          );
                        }
                      },
                    ),
                    SizedBox(height: 24.h),
                    CmatKumatContainer(
                      title: 'LIVE TEST',
                      preffixImage: SvgConstants.kumatImage,
                      onTap: () async {
                        var id = await getIdFromService(
                          code: 'ABC456',
                          courseList: state,
                        );
                        if (context.mounted) {
                          navigate(
                            context,
                            KumatScreen(id: id),
                          );
                        }
                      },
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
            ],
          ),
        ),
      ),
    );
  }

  Future<int> getIdFromService({
    List<CourseData>? courseList,
    required String code,
  }) async {
    if (courseList?.isNotEmpty ?? false) {
      var service =
          courseList?.where((element) => element.code == code).toList();
      if (service?.isNotEmpty ?? false) {
        return service?.first.id ?? -1;
      }
    }
    return -1;
  }
}
