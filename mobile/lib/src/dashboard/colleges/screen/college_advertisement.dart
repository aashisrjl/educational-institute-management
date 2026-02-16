import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/colleges/controller/college_controller.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/utils/url_launcher.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class TopCollegesAdvertisment extends StatefulWidget {
  final String title;
  final String facilityCode;

  const TopCollegesAdvertisment({
    super.key,
    required this.title,
    required this.facilityCode,
  });

  @override
  State<TopCollegesAdvertisment> createState() =>
      _TopCollegesAdvertismentState();
}

class _TopCollegesAdvertismentState extends State<TopCollegesAdvertisment> {
  late final CollegeController collegeController;
  final ScrollController _controller = ScrollController();

  @override
  void initState() {
    super.initState();
    collegeController = Get.put(CollegeController(widget.facilityCode));
    _controller.addListener(
      _scrollListener,
    );
  }

  _scrollListener() async {
    if (_controller.offset >= _controller.position.maxScrollExtent) {
      var nextPagination = collegeController.collegeModel.value.data?.next;
      if (nextPagination != null) {
        collegeController.fetchColleges(
          url: nextPagination,
          context: context,
          facilityCode: widget.facilityCode,
        );
      }
    }
  }

  @override
  void dispose() {
    Get.delete<CollegeController>();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: widget.title,
      backgroundColor: ColorConstants.backgroundColor,
      willPopScope: () async {
        Get.delete<CollegeController>();
        return Future.value(true);
      },
      getxController: () {
        Get.delete<CollegeController>();
        if (context.mounted) {
          Navigator.pop(context);
        }
      },
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: ColorConstants.whiteColor,
          boxShadow: [
            BoxShadow(
              offset: Offset.zero,
              color: const Color.fromARGB(255, 237, 235, 235).withOpacity(0.4),
            ),
          ],
        ),
        child: collegeController.obx(
          (state) => RefreshIndicator(
            onRefresh: () async {
              return await collegeController.fetchColleges(
                facilityCode: widget.facilityCode,
              );
            },
            child: ListView.separated(
              physics: const AlwaysScrollableScrollPhysics(),
              controller: _controller,
              itemCount: state?.length ?? 0,
              itemBuilder: (BuildContext context, int index) {
                return DecoratedBox(
                  decoration: BoxDecoration(
                    boxShadow: [
                      BoxShadow(
                        offset: const Offset(0, 4),
                        blurRadius: 20.r,
                        color: ColorConstants.blackColor8,
                      ),
                    ],
                    borderRadius: BorderRadius.circular(12.0),
                    color: Colors.white,
                  ),
                  child: Material(
                    borderRadius: BorderRadius.circular(12.0),
                    color: Colors.white,
                    child: InkWell(
                      borderRadius: BorderRadius.circular(12.0),
                      onTap: () async {
                        state?[index].url != null
                            ? await launchInBrowser(
                                Uri.parse(state![index].url!),
                              )
                            : null;
                      },
                      splashColor: ColorConstants.lightPrimaryColor,
                      splashFactory: InkSplash.splashFactory,
                      child: ListTile(
                        trailing: state?[index].url != null
                            ? const Icon(
                                Icons.link_rounded,
                                color: ColorConstants.primaryColor,
                              )
                            : null,
                        splashColor: ColorConstants.lightPrimaryColor,
                        enableFeedback: true,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(8.r),
                          side: BorderSide(
                            color: ColorConstants.greyColor77,
                            width: 0.5.r,
                          ),
                        ),
                        onTap: null,
                        dense: true,
                        contentPadding: EdgeInsets.symmetric(
                          horizontal: 12.w,
                          vertical: 12.h,
                        ),
                        visualDensity: VisualDensity.compact,
                        tileColor: ColorConstants.whiteColor,
                        leading: CustomSVGPicture.asset(
                          SvgConstants.collogeLogo,
                          width: 60.r,
                          height: 60.r,
                        ),
                        title: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            GenericText(
                              text: state?[index].collegeName ?? 'N/a',
                              hasLineHeight: false,
                              fontSize: 14.sp,
                              isMedium: true,
                            ),
                            Visibility(
                              visible: state?[index].address != null,
                              child: Column(
                                children: [
                                  SizedBox(
                                    height: 5.h,
                                  ),
                                  GenericText(
                                    text: state?[index].address ?? 'N/a',
                                    hasLineHeight: false,
                                    fontSize: 12.sp,
                                    isSemiBold: true,
                                    textColor: ColorConstants.greyColor45,
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                );
              },
              separatorBuilder: (BuildContext context, int index) {
                return SizedBox(
                  height: 14.h,
                );
              },
            ),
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
      ),
    );
  }
}
