import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class IdiomsSentenceScreen extends StatelessWidget {
  final List<int>? removeBorderIndex;
  final bool hasBorder;
  final List<Map<String, dynamic>> sentanceMap;
  final String title;
  const IdiomsSentenceScreen({
    super.key,
    required this.sentanceMap,
    required this.title,
    this.hasBorder = false,
    this.removeBorderIndex,
  });

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: title,
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: sentanceMap.map((e) {
            return Padding(
              padding:
                  hasBorder ? EdgeInsets.only(bottom: 10.h) : EdgeInsets.zero,
              child: Container(
                padding: hasBorder
                    ? EdgeInsets.zero
                    : EdgeInsets.symmetric(horizontal: 8.w, vertical: 16.h),
                decoration: BoxDecoration(
                  border: Border.all(
                    color: hasBorder ||
                            (removeBorderIndex
                                    ?.contains(sentanceMap.indexOf(e)) ??
                                true)
                        ? Colors.transparent
                        : ColorConstants.greyColor91,
                  ),
                  borderRadius: BorderRadius.circular(8.r),
                ),
                child: HtmlWidget(
                  textStyle: getRegularStyle(fontSize: 16.sp),
                  e['sentence'].toString(),
                  onLoadingBuilder: (context, element, loadingProgress) =>
                      Center(
                    child: LoadingAnimationWidget.loadingAnimation(
                      color: ColorConstants.primaryColor,
                      size: 50.h,
                    ),
                  ),
                ),
              ),
            );
          }).toList(),
        ),
      ),
    );
  }
}
