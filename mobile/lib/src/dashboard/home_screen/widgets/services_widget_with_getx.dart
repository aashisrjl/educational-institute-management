// import 'package:flutter/material.dart';
// import 'package:flutter_screenutil/flutter_screenutil.dart';
// import 'package:get/get.dart';
// import 'package:sikai/common/color_constants.dart';
// import 'package:sikai/common/font_constants.dart';
// import 'package:sikai/common/image_constants.dart';
// import 'package:sikai/src/dashboard/home_screen/widgets/facilities_constainer.dart';
// import 'package:sikai/src/services/abroad_studies/screen/abroad_studies_screen.dart';
// import 'package:sikai/src/services/career_counselling/screen/career_counselling_screen.dart';
// import 'package:sikai/src/services/cmat_kumat/screen/cmat_kumat_screen.dart';
// import 'package:sikai/src/services/controller/service_controller.dart';
// import 'package:sikai/src/services/it_training/screen/it_training_screen.dart';
// import 'package:sikai/utils/custom_loading/build_loading.dart';
// import 'package:sikai/utils/navigation_util.dart';
// import 'package:sikai/widgets/empty_state_widget.dart';
// import 'package:sikai/widgets/error_state_widget.dart';

// enum ServiceType { backgroundColor, textColor, image, function }

// class ServiceWidget extends StatelessWidget {
//   final String? title;
//   const ServiceWidget({super.key, this.title});
//   @override
//   Widget build(BuildContext context) {
//     ServiceController serviceController = Get.put(ServiceController());
//     return Column(
//       children: [
//         title != null
//             ? Align(
//                 alignment: Alignment.centerLeft,
//                 child: Text(
//                   title!,
//                   style: getMediumStyle(fontSize: 14.sp),
//                 ),
//               )
//             : const SizedBox.shrink(),
//         SizedBox(
//           height: 16.h,
//         ),
//         serviceController.obx(
//           (serviceState) {
//             return Wrap(
//               runSpacing: 10.h,
//               spacing: 10.w,
//               children: serviceState!.map((e) {
//                 Color backgoundColor = getServiceValue(
//                   context,
//                   ServiceType.backgroundColor,
//                   e.id ?? 0,
//                 );
//                 Color textColor = getServiceValue(
//                   context,
//                   ServiceType.textColor,
//                   e.id ?? 0,
//                 );
//                 String image = getServiceValue(
//                   context,
//                   ServiceType.image,
//                   e.id ?? 0,
//                 );
//                 Future onTap() => getServiceValue(
//                       context,
//                       ServiceType.function,
//                       e.id ?? 0,
//                     );

//                 return SizedBox(
//                   width: 170.w,
//                   child: FacilitiesContainer(
//                     title: e.name!.toUpperCase(),
//                     onTap: onTap,
//                     image: image,
//                     backgroundColor: backgoundColor,
//                     textColor: textColor,
//                   ),
//                 );
//               }).toList(),
//             );
//           },
//           onLoading: Center(
//             child: LoadingAnimationWidget.loadingAnimation(
//               color: ColorConstants.primaryColor,
//               size: 50.h,
//             ),
//           ),
//           onEmpty: const EmptyStateWidget(),
//           onError: (error) => const ErrorStateWidget(),
//         ),
//       ],
//     );
//   }
// }

// dynamic getServiceValue(
//   BuildContext context,
//   ServiceType type,
//   int id,
// ) {
//   switch (type) {
//     case ServiceType.backgroundColor:
//       if (id == 1) {
//         return ColorConstants.greenButtonColor;
//       } else if (id == 4) {
//         return ColorConstants.redButtonColor;
//       } else if (id == 3) {
//         return ColorConstants.blueButtonColor;
//       } else if (id == 6) {
//         return ColorConstants.yellowButtonColor;
//       } else {
//         return ColorConstants.blackColor;
//       }

//     case ServiceType.textColor:
//       if (id == 1) {
//         return ColorConstants.greenTextColor;
//       } else if (id == 4) {
//         return ColorConstants.redTextColor;
//       } else if (id == 3) {
//         return ColorConstants.buleTextColor;
//       } else if (id == 6) {
//         return ColorConstants.yellowTextColor;
//       } else {
//         return ColorConstants.whiteColor;
//       }
//     case ServiceType.image:
//       if (id == 1) {
//         return SvgConstants.cmatKumarIcon;
//       } else if (id == 4) {
//         return SvgConstants.itIcon;
//       } else if (id == 3) {
//         return SvgConstants.abroadStudiesIcon;
//       } else if (id == 6) {
//         return SvgConstants.counsellingIcon;
//       } else {
//         return SvgConstants.failureIcon;
//       }
//     case ServiceType.function:
//       if (id == 1) {
//         return navigate(
//           context,
//           const CmatKumatScreen(),
//         );
//       } else if (id == 4) {
//         return navigate(
//           context,
//           const ItTrainingScreen(),
//         );
//       } else if (id == 3) {
//         return navigate(
//           context,
//           const AbroadStudiesScreen(),
//         );
//       } else if (id == 6) {
//         return navigate(
//           context,
//           const CareerCounsellingScreen(),
//         );
//       } else {
//         return null;
//       }
//     default:
//       return null;
//   }
// }
