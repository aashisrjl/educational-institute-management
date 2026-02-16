import 'package:get/get.dart';
import 'package:sikai/api/general_api/education_level.dart';
import 'package:sikai/common/model/education_level_model.dart';
import 'package:sikai/src/auth/signup/model/signup_form_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class SignupFormController extends GetxController
    with StateMixin<List<EducationLevelData>> {
  var signupFormModel = SignupFormModel().obs;
  ValueNotifier<bool> recaptchaValidate = ValueNotifier(false);

  RxList<EducationLevelData> educationLevels = RxList();

  fillSignUpForm(
    BuildContext context, {
    String? email,
    String? password,
    String? confirmPassword,
    String? firstName,
    String? middleName,
    String? lastName,
    String? address,
    String? gender,
    String? college,
    String? phoneNumber,
    String? userEducation,
    String? educationLevel,
    String? dob,
    String? previousInstitute,
    SignupFormModel? signupForm,
  }) async {
    assert(() {
      if (email == null &&
          password == null &&
          confirmPassword == null &&
          firstName == null &&
          lastName == null &&
          address == null &&
          college == null &&
          dob == null &&
          previousInstitute == null &&
          signupForm != null) {
        return true;
      } else if (email != null &&
          password == null &&
          confirmPassword == null &&
          firstName != null &&
          lastName != null &&
          address != null &&
          college == null &&
          dob != null &&
          previousInstitute != null &&
          signupForm == null) {
        return true;
      } else {
        return false;
      }
    }());
    signupFormModel.value = signupForm ??
        SignupFormModel(
          user: User(
            confirmPassword: confirmPassword,
            password: password,
            email: email,
          ),
          address: address,
          college: college,
          firstName: firstName,
          middleName: middleName,
          lastName: lastName,
          gender: gender,
          phoneNumber: phoneNumber,
          educationLevel: educationLevel,
          userEducation: userEducation,
          dob: dob,
          previousInstitute: previousInstitute,
        );
  }

  getEducationLevels() async {
    try {
      if (educationLevels.isNotEmpty) return;
      change(null, status: RxStatus.loading());
      var response = await EducationLevelApi().getEducationLevel();
      if (response.runtimeType != CustomException) {
        educationLevels.addAll(List.from(response.data['data'])
            .map((e) => EducationLevelData.fromJson(e))
            .toList());
        change(educationLevels, status: RxStatus.success());
      } else {
        change(
          null,
          status: RxStatus.empty(),
        );
      }
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
