import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/image_constants.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/facilities_constainer.dart';
import 'package:sikai/src/services/abroad_studies/screen/abroad_studies_screen.dart';
import 'package:sikai/src/services/career_counselling/screen/career_counselling_screen.dart';
import 'package:sikai/src/services/cmat_kumat/screen/cmat_kumat_screen.dart';
import 'package:sikai/src/services/it_training/screen/it_training_screen.dart';
import 'package:sikai/src/services/model/service_model.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/navigation_util.dart';

class ServiceWidget extends StatefulWidget {
  final String? title;
  final List<ServiceData>? serviceData;

  const ServiceWidget({
    super.key,
    this.title,
    this.serviceData,
  });

  @override
  State<ServiceWidget> createState() => _ServiceWidgetState();
}

class _ServiceWidgetState extends State<ServiceWidget> {
  @override
  void initState() {
    super.initState();

    _hiveHelper = Get.put(HiveHelper.instance);
  }

  late final HiveHelper _hiveHelper;

  Future<int> getIdFromService({required String code}) async {
    ServiceModel? serviceModel;
    var servicesHiveData = await _hiveHelper.readData(
          key: HiveConstants.servicesHiveData,
        ) ??
        {};
    if (servicesHiveData.isNotEmpty) {
      serviceModel = ServiceModel.fromJson(servicesHiveData);
      var serviceList =
          serviceModel.data?.where((element) => element.code == code).toList();
      if (serviceList?.isNotEmpty ?? false) {
        return serviceList?.first.id ?? -1;
      }
    }
    return -1;
  }

  @override
  Widget build(BuildContext context) {
    var serviceList = [
      FacilitiesContainer(
        title: 'TESTS',
        onTap: () async {
          var id = await getIdFromService(code: 'mat-01');
          if (context.mounted) {
            navigate(
              context,
              CmatKumatScreen(
                id: id,
              ),
            );
          }
        },
        image: SvgConstants.cmatKumarIcon,
        gradientColor: ColorConstants.cmatLinearGradient,
      ),
      FacilitiesContainer(
        title: 'COURSES',
        onTap: true
            ? null
            : () async {
                var id = await getIdFromService(code: 'it-01');
                if (context.mounted) {
                  navigate(
                    context,
                    ItTrainingScreen(
                      id: id,
                    ),
                  );
                }
              },
        image: SvgConstants.itIcon,
        // backgroundColor: ColorConstants.redButtonColor,
        // textColor: ColorConstants.redTextColor,
        gradientColor: ColorConstants.itLinearGradient,
      ),
      FacilitiesContainer(
        title: 'SCHOLARSHIP',
        onTap: true
            ? null
            : () async {
                var id = await getIdFromService(code: 'abroad-01');
                if (context.mounted) {
                  navigate(
                    context,
                    AbroadStudiesScreen(id: id),
                  );
                }
              },
        image: SvgConstants.abroadStudiesIcon,
        // backgroundColor: ColorConstants.blueButtonColor,
        // textColor: ColorConstants.buleTextColor,
        gradientColor: ColorConstants.abroadLinearGradient,
      ),
      FacilitiesContainer(
        title: 'LEADERBOARD',
        onTap: true
            ? null
            : () async {
                var id = await getIdFromService(code: 'career-01');
                if (context.mounted) {
                  navigate(
                    context,
                    CareerCounsellingScreen(id: id),
                  );
                }
              },
        image: SvgConstants.careerIcon,
        // backgroundColor: ColorConstants.yellowButtonColor,
        // textColor: ColorConstants.yellowTextColor,
        gradientColor: ColorConstants.careerLinearGradient,
      ),
    ];

    return Column(
      children: [
        widget.title != null
            ? Align(
                alignment: Alignment.centerLeft,
                child: GenericText(
                  text: widget.title!,
                  fontSize: 14.sp,
                  isMedium: true,
                  hasLineHeight: false,
                ),
              )
            : const SizedBox.shrink(),
        SizedBox(
          height: 16.h,
        ),
        GridView.builder(
          padding: EdgeInsets.zero,
          physics: const NeverScrollableScrollPhysics(),
          shrinkWrap: true,
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            crossAxisSpacing: 16.r,
            mainAxisSpacing: 16.r,
          ),
          itemBuilder: (context, index) {
            return serviceList[index];
          },
          itemCount: serviceList.length,
        ),
        SizedBox(
          height: 10.h,
        ),
      ],
    );
  }
}
