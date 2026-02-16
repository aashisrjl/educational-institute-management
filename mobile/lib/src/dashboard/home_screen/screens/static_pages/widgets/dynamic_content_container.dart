import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/onboarding/widgets/custom_circular_avatar.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

class DynamicContentContainer extends StatelessWidget {
  final String? image;
  final String title;
  const DynamicContentContainer({
    super.key,
    this.image,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: BoxDecoration(
        color: ColorConstants.whiteColor,
        borderRadius: BorderRadius.circular(8.r),
        border: Border.all(
          color: ColorConstants.whiteColotShade2,
          width: .5.sp,
        ),
        boxShadow: [
          BoxShadow(
            color: ColorConstants.whiteColotShade2.withOpacity(0.7),
            blurRadius: 15.r,
            offset: Offset(10.r, 7.r), // Shadow position
          ),
        ],
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          IgnorePointer(
            ignoring: true,
            child: CustomCircularAvatar(
              type: ImageExtension.svg,
              image: image,
              width: 42.r,
              padding: 0,
              onTap: null,
            ),
          ),
          SizedBox(
            height: 13.h,
          ),
          SizedBox(
            child: GenericText(
              text: title,
              hasLineHeight: false,
              isSemiBold: true,
              fontSize: 14.sp,
              textAlign: TextAlign.center,
              textColor: ColorConstants.greyTextColor36,
            ),
          ),
        ],
      ),
    );
  }
}
