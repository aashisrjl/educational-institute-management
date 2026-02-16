import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class BloodRelationWidget extends StatelessWidget {
  final String title;
  final String text;
  const BloodRelationWidget({
    super.key,
    required this.text,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        border: Border.all(
          color: ColorConstants.greyColor91,
        ),
        borderRadius: BorderRadius.circular(
          6.r,
        ),
      ),
      padding: EdgeInsets.symmetric(horizontal: 10.w, vertical: 3.h),
      child: RichText(
        text: TextSpan(
          children: [
            TextSpan(
              text: title,
              style: getSemiBoldStyle(
                fontSize: 15.sp,
                color: ColorConstants.greyColor27,
              ),
            ),
            TextSpan(
              text: text,
              style: getMediumStyle(
                fontSize: 15,
                color: ColorConstants.greyColor45,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
