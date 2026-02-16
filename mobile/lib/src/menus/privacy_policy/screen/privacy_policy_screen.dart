import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/htmlConstants/privacy_policy_html.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class PrivacyPolicyScreen extends StatelessWidget {
  final bool isForSignup;

  const PrivacyPolicyScreen({
    super.key,
    this.isForSignup = false,
  });

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Privacy Policy',
      bottomWidget: isForSignup? Padding(
        padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 8.h),
        child: Row(
          children: [
            Expanded(
              child: GenericButton(
                buttonTitle: "Decline",
                buttonColor: ColorConstants.redButtonColor,
                borderColor: ColorConstants.redButtonColor,
                textColor: ColorConstants.redTextColor,
                onPressed: () {
                  Navigator.of(context).pop(false);
                },
              ),
            ),
            SizedBox(
              width: 12.w,
            ),
            Expanded(
              child: GenericButton(
                buttonTitle: "Accept",
                onPressed: () {
                  Navigator.of(context).pop(true);
                },
              ),
            )
          ],
        ),
      ):null,
      child: SingleChildScrollView(
        child: Padding(
          padding: EdgeInsets.only(
            bottom: 24.h,
          ),
          child: HtmlWidget(
            privacyPolicyHtml,
          ),
        ),
      ),
    );
  }
}

class PrivacyContainer extends StatelessWidget {
  final String title;
  final List<Widget> children;

  const PrivacyContainer({
    super.key,
    required this.children,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      // padding: EdgeInsets.all(16.w),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(4.r),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              // Container(
              //   width: 8.r,
              //   height: 8.r,
              //   decoration: const BoxDecoration(
              //     shape: BoxShape.circle,
              //     color: ColorConstants.primaryColor,
              //   ),
              // ),
              // SizedBox(width: 8.w),
              Flexible(
                child: Text(
                  title,
                  style: getBoldStyle(
                    fontSize: 15.sp,
                    hasLineHeight: false,
                  ),
                  textAlign: TextAlign.justify,
                ),
              ),
            ],
          ),
          SizedBox(height: 8.h),
          ListView.separated(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemBuilder: (context, index) {
              return children[index];
            },
            separatorBuilder: ((context, index) => SizedBox(
                  height: 8.h,
                )),
            itemCount: children.length,
          )
        ],
      ),
    );
  }
}

class PrivacyNumberBulletin extends StatelessWidget {
  final String title;
  final String subtitle;

  const PrivacyNumberBulletin({
    super.key,
    required this.subtitle,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    return RichText(
      textAlign: TextAlign.justify,
      text: TextSpan(
        children: [
          TextSpan(
            text: title,
            style: getSemiBoldStyle(
              fontSize: 15,
            ),
          ),
          TextSpan(
            text: subtitle,
            style: getRegularStyle(
              fontSize: 15,
            ),
          ),
        ],
      ),
    );
  }
}
