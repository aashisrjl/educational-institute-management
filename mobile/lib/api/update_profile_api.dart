import 'package:dio/dio.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class UpdateProfileApi {
  final _sikaaiClient = SikaaiClient.instance;

  updateProfileApi({
    String? firstName = "",
    String? middleName = "",
    String? lastName = "",
    String? profileImage = "",
    String? phone = "",
    String? address = "",
    String? gender = "",
    String? dob = "",
    String? educationLevel = "",
    String? userEducation = "",
    String? previousInstitute = "",
  }) async {
    // Map profileBody = {
    //   'full_name': fullName,
    //   'address': address,
    //   // 'profile_picture': profileImage,
    //   'college': university,
    //   'phone_number': phone,
    // };
    FormData profileBody = FormData();
    profileBody.fields.add(MapEntry('first_name', firstName ?? ""));
    profileBody.fields.add(MapEntry('middle_name', middleName ?? ""));
    profileBody.fields.add(MapEntry('last_name', lastName ?? ""));
    profileBody.fields.add(MapEntry('address', address ?? ""));
    profileBody.fields.add(MapEntry('phone_number', phone ?? ""));
    profileBody.fields.add(MapEntry('dob', dob ?? ""));
    profileBody.fields.add(MapEntry('gender', gender ?? ""));
    profileBody.fields.add(MapEntry("education_level", educationLevel ?? ""));
    profileBody.fields.add(MapEntry("user_education", userEducation ?? ""));
    profileBody.fields
        .add(MapEntry("previous_institution", previousInstitute ?? ""));
    if (profileImage != null && profileImage.isNotEmpty) {
      if (!profileImage.contains("media/profile_pictures")) {
        profileBody.files.add(
          MapEntry(
            'profile_picture',
            await MultipartFile.fromFile(
              profileImage,
              filename: "profile_picture.png",
            ),
          ),
        );
      }
    }
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.patchMultiPartWithToken,
        url: '${Urls.fetchProfile}',
        parameter: profileBody,
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
        } else {
          throw 'Server Error';
        }
      } else {
        throw 'Server Error';
      }
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  deleteProfile() async {
    try {
      var response = await _sikaaiClient.request(
          requestType: RequestType.patchWithToken,
          url: Urls.deleteProfile,
          parameter: {'is_active': true});

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
        } else {
          throw 'Server Error';
        }
      } else {
        throw 'Server Error';
      }
      return response;
    } catch (e, s) {
      return getCustomException(e);
    }
  }
}
