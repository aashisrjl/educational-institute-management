import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class PasswordNoteWidget extends StatelessWidget {
  const PasswordNoteWidget({
    super.key,
  });

  @override
  Widget build(BuildContext context) {
    return RichText(
      text: TextSpan(
        children: [
          TextSpan(
            text: 'Note\n',
            style: getSemiBoldStyle(
              fontSize: 14,
              color: ColorConstants.primaryColor40,
            ),
          ),
          TextSpan(
            text:
                '- The password must contain one uppercase, one number and one special character and length should be eight.',
            style: getMediumStyle(
              fontSize: 12.sp,
              color: ColorConstants.primaryColor40,
            ),
          ),
        ],
      ),
    );
  }
}
