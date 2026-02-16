import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class SpecificRuleScreens extends StatelessWidget {
  final List<int>? removeBorderIndex;
  final bool hasBorder;
  final List<Map<String, dynamic>> sentanceMap;
  final String title;
  const SpecificRuleScreens({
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
              padding: EdgeInsets.only(bottom: 23.h),
              child: Container(
                padding: hasBorder
                    ? EdgeInsets.zero
                    : EdgeInsets.symmetric(horizontal: 8.w, vertical: 16.h),
                decoration: BoxDecoration(
                  border: Border.all(
                    color: hasBorder ||
                            (e['sentence'].toString().contains('remove_border'))
                        ? Colors.transparent
                        : ColorConstants.greyColor91,
                  ),
                  borderRadius: BorderRadius.circular(8.r),
                ),
                child: Column(
                  children: [
                    HtmlWidget(
                      textStyle: getRegularStyle(fontSize: 16.sp),
                      e['sentence'].toString().replaceAll('remove_border', ''),
                    ),

                    // if(e['image'].runtimeType)
                    Wrap(
                      children: (e['image'] as List)
                          .map(
                            (e) => Image.asset(
                              'assets/png/$e',
                              fit: BoxFit.contain,
                              width: double.infinity,
                              errorBuilder: (_, __, ___) {
                                return const SizedBox.shrink();
                              },
                            ),
                          )
                          .toList(),
                    ),
                  ],
                ),
              ),
            );
          }).toList(),
        ),
      ),
    );
  }
}
