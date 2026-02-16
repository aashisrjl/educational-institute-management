import 'package:dio/dio.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/dashboard/home_screen/screens/generic_video_player.dart';
import 'package:sikai/src/menus/about_us/controller/about_us_controller.dart';
import 'package:sikai/src/menus/about_us/controller/about_us_media_controller.dart';
import 'package:sikai/src/menus/about_us/model/about_us_media.dart';
import 'package:sikai/src/menus/about_us/model/about_us_model.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';
import 'package:path_provider/path_provider.dart';

class AboutUsScreen extends StatefulWidget {
  const AboutUsScreen({super.key});

  @override
  State<AboutUsScreen> createState() => _AboutUsScreenState();
}

class _AboutUsScreenState extends State<AboutUsScreen> {
  late final HiveHelper _hiveHelper;
  late final AboutUsController aboutUsController;
  late final AboutUsMediaController aboutUsMediaController;

  @override
  void initState() {
    super.initState();
    _hiveHelper = Get.put(HiveHelper.instance);
    aboutUsController = Get.put(AboutUsController());
    aboutUsController.fetchAboutUs();
    aboutUsMediaController = Get.put(AboutUsMediaController());
    aboutUsMediaController.fetchAboutUs();
  }

  Future<String> downloadVideo(String videoUrl) async {
    try {
      var aboutUsHiveData = await _hiveHelper.readData(
            key: HiveConstants.aboutUsMediaHiveData,
          ) ??
          {};
      var aboutUsMediaModel = AboutUsMediaModel.fromJson(aboutUsHiveData);

      if (!(aboutUsMediaModel.data?.first.video
              ?.contains('customDownloadAboutUsVideo') ??
          true)) {
        Dio dio = Dio();
        var cacheDir = await getTemporaryDirectory();
        var savePath = '${cacheDir.path}/customDownloadAboutUsVideo.mp4';

        await dio.download(
          videoUrl,
          savePath,
          options: Options(responseType: ResponseType.bytes),
        );

        if (aboutUsHiveData.isNotEmpty) {
          aboutUsMediaModel.data?.first.video = savePath;
          await _hiveHelper.writeData(
            aboutUsMediaModel.toJson(),
            key: HiveConstants.aboutUsMediaHiveData,
          );
        }
        return savePath;
      } else {
        return aboutUsMediaModel.data?.first.video ?? 'N/a';
      }
    } catch (e) {
      return videoUrl;
    }
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      willPopScope: () async {
        await Get.delete<AboutUsController>();
        await Get.delete<AboutUsMediaController>();
        return Future.value(true);
      },
      getxController: () async {
        await Get.delete<AboutUsController>();
        await Get.delete<AboutUsMediaController>();
        if (context.mounted) {
          Navigator.pop(context);
        }
      },
      appBarTitle: 'About Us',
      child: RefreshIndicator(
        onRefresh: () async {
          await aboutUsController.fetchAboutUs();
          await aboutUsMediaController.fetchAboutUs();
        },
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              aboutUsMediaController.obx(
                (state) {
                  return ListView.separated(
                    separatorBuilder: (context, index) {
                      return SizedBox(
                        height: 16.h,
                      );
                    },
                    itemCount: state?.length ?? 0,
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    itemBuilder: (context, index) {
                      return Column(
                        mainAxisSize: MainAxisSize.min,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          if (state?[index].heading != null) ...[
                            GenericText(
                              text: state?[index].heading ?? 'N/a',
                              isSemiBold: true,
                              fontSize: 15.sp,
                              textColor: ColorConstants.primaryColor,
                            ),
                            SizedBox(height: 16.h),
                          ],
                          if (state?[index].description != null) ...[
                            GenericText(
                              text: state?[index].description ?? 'N/a',
                              fontSize: 14.sp,
                              textColor: ColorConstants.greyTextColor36,
                              textAlign: TextAlign.justify,
                            ),
                            SizedBox(height: 16.h),
                          ],
                          FutureBuilder(
                            builder: (context, snapShot) {
                              if (snapShot.connectionState ==
                                  ConnectionState.waiting) {
                                return Center(
                                  child:
                                      LoadingAnimationWidget.loadingAnimation(
                                    color: ColorConstants.primaryColor,
                                    size: 50.h,
                                  ),
                                );
                              }
                              return snapShot.data ?? const SizedBox.shrink();
                            },
                            future: getDynamicVideoPlayer(
                              videoUrl:
                                  '${Urls.devUrl}/${state?[index].video}',
                            ),
                          ),
                        ],
                      );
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

              // SizedBox(height: 87.h),
              SizedBox(height: 20.h),
              aboutUsController.obx(
                (aboutUsState) {
                  return ListView.separated(
                    separatorBuilder: (context, index) {
                      return SizedBox(
                        height: 16.h,
                      );
                    },
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    itemBuilder: (context, index) {
                      return AboutUsContentWidget(
                        aboutUsData: aboutUsState?[index] ?? AboutUsData(),
                      );
                    },
                    itemCount: aboutUsState?.length ?? 0,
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

  Future<Widget> getDynamicVideoPlayer({
    required String videoUrl,
  }) async {
    var isDownloaded = await downloadVideo(
      videoUrl,
    );
    return CustomVideoPlayer(
      videoUrl: isDownloaded,
    );
  }
}

class AboutUsContentWidget extends StatelessWidget {
  final AboutUsData aboutUsData;
  const AboutUsContentWidget({
    super.key,
    required this.aboutUsData,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Visibility(
          visible: aboutUsData.heading != null,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                aboutUsData.heading ?? 'N/a',
                style: getSemiBoldStyle(
                  fontSize: 15.sp,
                  color: ColorConstants.primaryColor,
                ),
              ),
              SizedBox(height: 16.h),
            ],
          ),
        ),
        Container(
          padding: EdgeInsets.symmetric(
            horizontal: 23.w,
            vertical: 19.h,
          ),
          decoration: BoxDecoration(
            border: Border.all(
              width: 1,
              color: ColorConstants.greyColor91,
            ),
            borderRadius: BorderRadius.circular(8.r),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              GenericButton(
                buttonTitle: aboutUsData.subHeading ?? 'N/a',
                onPressed: () {},
                buttonRadius: 30.r,
              ),
              SizedBox(height: 10.h),
              Text(
                aboutUsData.description ?? 'N/a',
                textAlign: TextAlign.justify,
                style: getRegularStyle(
                  fontSize: 14.sp,
                  color: ColorConstants.greyTextColor36,
                ),
              ),
            ],
          ),
        ),
        // SizedBox(height: 16.h),
        // Container(
        //   padding: EdgeInsets.symmetric(
        //     horizontal: 23.w,
        //     vertical: 19.h,
        //   ),
        //   decoration: BoxDecoration(
        //     border: Border.all(
        //       width: 1,
        //       color: ColorConstants.greyColor91,
        //     ),
        //     borderRadius: BorderRadius.circular(8.r),
        //   ),
        //   child: Column(
        //     children: [
        //       GenericButton(
        //         buttonTitle: 'Whats in it for you',
        //         onPressed: () {},
        //       ),
        //       SizedBox(height: 10.h),
        //       Text(
        //         'Sikaai provides a complete package for online learning with live classes, dedicated faculties, regular exams and resources for CMAT and KUUMAT preparation.',
        //         style: getRegularStyle(
        //           fontSize: 14.sp,
        //           color: ColorConstants.greyTextColor36,
        //         ),
        //       ),
        //     ],
        //   ),
        // ),
        // SizedBox(height: 16.h),
        // Container(
        //   padding: EdgeInsets.symmetric(
        //     horizontal: 23.w,
        //     vertical: 19.h,
        //   ),
        //   decoration: BoxDecoration(
        //     border: Border.all(
        //       width: 1,
        //       color: ColorConstants.greyColor91,
        //     ),
        //     borderRadius: BorderRadius.circular(8.r),
        //   ),
        //   child: Column(
        //     children: [
        //       GenericButton(
        //         buttonTitle: 'Study from anywhere',
        //         onPressed: () {},
        //       ),
        //       SizedBox(height: 10.h),
        //       Text(
        //         'Take classes on the go with Sikaai.Study from your room, the bus, or wherever you learn best.',
        //         style: getRegularStyle(
        //           fontSize: 14.sp,
        //           color: ColorConstants.greyTextColor36,
        //         ),
        //       ),
        //     ],
        //   ),
        // ),
        // SizedBox(height: 16.h),
      ],
    );
  }
}
