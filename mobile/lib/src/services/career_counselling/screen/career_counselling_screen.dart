import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/advertisement_slider/controller/advertisement_controller.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/custom_carousel_slider.dart';
import 'package:sikai/src/services/controller/service_by_id_controller.dart';
import 'package:sikai/src/services/widgets/get_connect_widget.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class CareerCounsellingScreen extends StatelessWidget {
  final int id;
  const CareerCounsellingScreen({
    super.key,
    required this.id,
  });

  @override
  Widget build(BuildContext context) {
    AdvertisementController advertisementController =
        Get.put(AdvertisementController());
    ServiceByIdController serviceByIdController =
        Get.put(ServiceByIdController(serviceId: id));
    return Scaffold(
      appBar: AppBar(
        systemOverlayStyle: const SystemUiOverlayStyle(
          systemNavigationBarColor: Colors.transparent,
          statusBarColor: ColorConstants.primaryColor,
          systemNavigationBarIconBrightness: Brightness.light,
          statusBarIconBrightness: Brightness.dark,
          statusBarBrightness: Brightness.light,
        ),
        backgroundColor: ColorConstants.primaryColor,
        title: Text(
          'Career Counselling',
          style: getMediumStyle(
            fontSize: 16.sp,
            color: ColorConstants.whiteColor,
          ),
        ),
      ),
      body: PopScope(
        canPop: true,
        onPopInvoked: (didPop) async {
          await Get.delete<ServiceByIdController>();
          await Get.delete<AdvertisementController>();
        },
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(height: 10.h),
              Container(
                padding: EdgeInsets.symmetric(horizontal: 20.w),
                child: Column(
                  children: [
                    Obx(
                      () => advertisementController
                                      .advertisementCareerModel.value.data !=
                                  null &&
                              advertisementController.advertisementCareerModel
                                  .value.data!.isNotEmpty
                          ? Column(
                              children: [
                                CustomCarosuelSlider(
                                  customAdvertisements: advertisementController
                                      .advertisementCareerModel.value.data!,
                                ),
                                SizedBox(height: 24.h),
                              ],
                            )
                          : const SizedBox.shrink(),
                    ),
                    serviceByIdController.obx(
                      (state) => GenericText(
                        text: state?.first.description ?? 'N/a',
                        hasLineHeight: true,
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
                  ],
                ),
              ),
              GetConnectedWidget(
                serviceId: id,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
