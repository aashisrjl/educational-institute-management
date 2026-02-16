import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class CustomHtmlListWidget extends StatelessWidget {
  final List<Map<String, dynamic>> sentanceMap;

  const CustomHtmlListWidget({
    super.key,
    required this.sentanceMap,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: sentanceMap.map((e) {
        return Padding(
          padding: EdgeInsets.only(bottom: 24.0.h),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Container(
                decoration: const BoxDecoration(
                  shape: BoxShape.circle,
                  color: ColorConstants.primaryColor,
                ),
                width: 8.r,
                height: 8.r,
              ),
              SizedBox(
                width: 14.w,
              ),
              Flexible(
                child: HtmlWidget(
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
            ],
          ),
        );
      }).toList(),
    );
  }
}
