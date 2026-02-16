import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/advertisement_slider/controller/advertisement_controller.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/custom_carousel_slider.dart';
import 'package:sikai/src/services/abroad_studies/widgets/ept_widget.dart';
import 'package:sikai/src/services/controller/service_by_id_controller.dart';
import 'package:sikai/src/services/widgets/get_connect_widget.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class AbroadStudiesScreen extends StatelessWidget {
  final int id;
  const AbroadStudiesScreen({
    super.key,
    required this.id,
  });

  @override
  Widget build(BuildContext context) {
    AdvertisementController advertisementController =
        Get.put(AdvertisementController());
    ServiceByIdController serviceByIdController = Get.put(
      ServiceByIdController(
        serviceId: id,
      ),
    );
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
          'Abroad Studies',
          style: getMediumStyle(
            fontSize: 16.sp,
            color: ColorConstants.whiteColor,
          ),
        ),
      ),
      body: PopScope(
        canPop: true,
        onPopInvoked: (didPop) async {
          await Get.delete<AdvertisementController>();
          await Get.delete<ServiceByIdController>();
        },
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: EdgeInsets.symmetric(horizontal: 20.w),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Obx(
                      () => advertisementController
                                      .advertisementAbroadModel.value.data !=
                                  null &&
                              advertisementController.advertisementAbroadModel
                                  .value.data!.isNotEmpty
                          ? Column(
                              children: [
                                SizedBox(height: 10.h),
                                CustomCarosuelSlider(
                                  customAdvertisements: advertisementController
                                      .advertisementAbroadModel.value.data!,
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
                        text: 'What we teach',
                        textColor: ColorConstants.primaryColor,
                        fontSize: 14,
                        isSemiBold: true,
                      ),
                    ),
                    SizedBox(height: 20.h),
                    const EptWidget(),
                    SizedBox(height: 20.h),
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
