class ProfileModel {
  String? message;
  Data? data;
  bool? success;

  ProfileModel({this.message, this.data, this.success});

  ProfileModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = Data.fromJson(json['data']);
    }
    success = json['success'];
  }

  Map<String, dynamic> toJson() {
    Map<String, dynamic> data = <String, dynamic>{};
    data['message'] = message;
    if (this.data != null) {
      data['data'] = this.data!.toJson();
    }
    data['success'] = success;
    return data;
  }
}

class Data {
  int? id;
  int? user;
  String? email;
  String? firstName;
  String? middleName;
  String? lastName;
  String? fullName;
  String? gender;
  String? address;
  String? profilePicture;
  int? educationLevel;
  int? userEducation;
  String? dob;
  String? phoneNumber;
  String? previousInstitution;
  String? registrationNumber;
  String? createdAt;
  bool? active;

  Data(
      {this.id,
      this.user,
      this.email,
      this.firstName,
      this.middleName,
      this.lastName,
      this.fullName,
      this.gender,
      this.address,
      this.profilePicture,
      this.educationLevel,
      this.userEducation,
      this.dob,
      this.phoneNumber,
      this.registrationNumber,
      this.createdAt,
      this.previousInstitution,
      this.active});

  Data.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    user = json['user'];
    email = json['email'];
    firstName = json['first_name'];
    middleName = json['middle_name'];
    lastName = json['last_name'];
    fullName = json['full_name'];
    gender = json['gender'];
    address = json['address'];
    profilePicture = json['profile_picture'];
    educationLevel = json['education_level'];
    userEducation = json['user_education'];
    dob = json['dob'];
    phoneNumber = json['phone_number'];
    registrationNumber = json['registration_number'];
    previousInstitution = json['previous_institution'];
    createdAt = json['created_at'];
    active = json['active'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['user'] = user;
    data['email'] = email;
    data['first_name'] = firstName;
    data['middle_name'] = middleName;
    data['last_name'] = lastName;
    data['full_name'] = fullName;
    data['gender'] = gender;
    data['address'] = address;
    data['profile_picture'] = profilePicture;
    data['education_level'] = educationLevel;
    data['user_education'] = userEducation;
    data['dob'] = dob;
    data['phone_number'] = phoneNumber;
    data['registration_number'] = registrationNumber;
    data['previous_institution'] = previousInstitution;
    data['created_at'] = createdAt;
    data['active'] = active;
    return data;
  }
}
