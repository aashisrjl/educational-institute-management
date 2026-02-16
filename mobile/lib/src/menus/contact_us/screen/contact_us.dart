import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/menus/contact_us/controller/contact_us_controller.dart';
import 'package:sikai/src/menus/contact_us/controller/map_location_controller.dart';
import 'package:sikai/src/menus/contact_us/screen/osm_location_widget.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/utils/url_launcher.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class ContactUs extends StatefulWidget {
  const ContactUs({super.key});

  @override
  State<ContactUs> createState() => _ContactUsState();
}

class _ContactUsState extends State<ContactUs> {
  late final MapLocationController  mapLocationController;
  late final ContactusController contactusController;

  @override
  void initState() {
    super.initState();
    mapLocationController = Get.put(MapLocationController());
    contactusController = Get.put(ContactusController());
    contactusController.fetchContactUs();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      willPopScope: () async {
        await Get.delete<ContactusController>();
        await Get.delete<MapLocationController>();
        return Future.value(true);
      },
      getxController: () async {
        await Get.delete<ContactusController>();
        await Get.delete<MapLocationController>();
        if (context.mounted) {
          Navigator.pop(context);
        }
      },
      appBarTitle: 'Contact Us',
      child: RefreshIndicator(
        onRefresh: () async {
          await contactusController.fetchContactUs();
          await mapLocationController.fetchMapLocation();
        },
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              mapLocationController.obx(
                (state) {
                  return OSMMapWidget(
                    longitude: double.tryParse(
                          state?.first.longitude?.trim() ?? 'n/a',
                        ) ??
                        27.70113996596937,
                    latitude: double.tryParse(
                          state?.first.latitude?.trim() ?? 'n/a',
                        ) ??
                        85.32261579576951,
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
              SizedBox(height: 32.h),
              Text(
                'Discover Us',
                style: getSemiBoldStyle(
                  fontSize: 16,
                  color: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(height: 18.h),
              contactusController.obx(
                (state) {
                  return ListView.separated(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    itemBuilder: (context, index) {
                      return ContactInfoContainer(
                        title: index == 0
                            ? 'Mail'
                            : index == 1
                                ? 'Address'
                                : index == 2
                                    ? 'Phone No'
                                    : '',
                        value: state?[index].description ?? 'N/a',
                      );
                    },
                    itemCount: state?.length ?? 0,
                    separatorBuilder: (context, index) {
                      return SizedBox(height: 24.h);
                    },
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
            ],
          ),
        ),
      ),
    );
  }
}

class ContactInfoContainer extends StatelessWidget {
  final String title;
  final String value;
  const ContactInfoContainer({
    super.key,
    required this.title,
    required this.value,
  });

  urlLaunchHandler({
    required String title,
    required String value,
  }) {
    switch (title.trim().toLowerCase()) {
      case 'address':
        break;
      case 'phone no':
        return makePhoneCall('+977 $value');
      case 'mail':
        return sendEmail(value);

      default:
        null;
    }
  }

  iconHandler({
    required String title,
  }) {
    switch (title.trim().toLowerCase()) {
      case 'address':
        return CustomSVGPicture.asset(
          SvgConstants.addressIcon,
          color: ColorConstants.primaryColor,
        );
      case 'phone no':
        return CustomSVGPicture.asset(
          SvgConstants.contactIcon,
          color: ColorConstants.primaryColor,
        );
      case 'mail':
        return CustomSVGPicture.asset(
          SvgConstants.emailIcon,
          color: ColorConstants.primaryColor,
        );

      default:
        return const SizedBox.shrink();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            iconHandler(title: title),
            SizedBox(width: 10.w),
            GestureDetector(
              onTap: () {
                urlLaunchHandler(title: title, value: value);
              },
              child: Text(
                title,
                style: getMediumStyle(
                  fontSize: 14.sp,
                  color: ColorConstants.primaryColor,
                  hasLineHeight: false,
                ),
              ),
            ),
          ],
        ),
        SizedBox(height: 8.h),
        Text(
          value,
          style: getRegularStyle(
            fontSize: 14,
            color: ColorConstants.greyTextColor36,
            hasLineHeight: false,
          ),
        ),
      ],
    );
  }
}
