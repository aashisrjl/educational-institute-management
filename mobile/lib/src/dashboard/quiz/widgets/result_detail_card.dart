import 'package:sikai/common/common_export.dart';

import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';

class ResultDetailCard extends StatelessWidget {
  final String title;
  final String? value;
  final Color titleColor;
  final Color bgColor;

  const ResultDetailCard({
    super.key,
    required this.title,
    this.value,
    required this.titleColor,
    required this.bgColor,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: EdgeInsets.only(bottom: 12.h),
      padding: EdgeInsets.symmetric(
        horizontal: 8.w,
        vertical: 12.h,
      ),
      width: double.infinity,
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(4.r),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          GenericText(
            text: title,
            fontSize: 12.sp,
            isMedium: true,
            textColor: titleColor,
          ),
          if (value != null)
            GenericText(
              text: value!,
              fontSize: 12.sp,
              isBold: true,
            ),
        ],
      ),
    );
  }
}
