// ignore_for_file: public_member_api_docs, sort_constructors_first
class SignupFormModel {
  User? user;
  String? firstName;
  String? middleName;
  String? lastName;
  String? gender;
  String? address;
  String? college;
  String? phoneNumber;
  String? userEducation;
  String? educationLevel;
  String? dob;
  String? previousInstitute;

  SignupFormModel({
    this.user,
    this.firstName,
    this.middleName,
    this.lastName,
    this.gender,
    this.address,
    this.college,
    this.phoneNumber,
    this.userEducation,
    this.educationLevel,
    this.dob,
    this.previousInstitute,
  });

  SignupFormModel.fromJson(Map<String, dynamic> json) {
    user = json['user'] != null ? User.fromJson(json['user']) : null;
    firstName = json['first_name'];
    middleName = json['middle_name'];
    lastName = json['last_name'];
    gender = json['gender'];
    address = json['address'];
    college = json['college'];
    phoneNumber = json['phone_number'];
    dob = json["dob"];
    educationLevel = json["education_level"];
    userEducation = json["user_education"];
    previousInstitute = json["previous_institution"];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};

    if (user != null) {
      data['user'] = user!.toJson();
    }
    data['first_name'] = firstName;
    data['middle_name'] = middleName;
    data['last_name'] = lastName;
    data['gender'] = gender;
    data['address'] = address;
    data['college'] = college;
    data['phone_number'] = phoneNumber;
    data['dob'] = dob;
    data["education_level"] = educationLevel;
    data["user_education"] = userEducation;
    data['previous_institution'] = previousInstitute;
    return data;
  }

  SignupFormModel copyWith({
    User? user,
    String? fullName,
    String? firstName,
    String? middleName,
    String? lastName,
    String? gender,
    String? address,
    String? college,
    String? phoneNumber,
    String? dob,
    String? userEducation,
    String? previousInstitute,
    String? educationLevel,
  }) {
    return SignupFormModel(
      user: user ?? this.user,
      firstName: firstName ?? this.firstName,
      middleName: middleName ?? this.middleName,
      lastName: lastName ?? this.lastName,
      gender: gender ?? this.gender,
      address: address ?? this.address,
      college: college ?? this.college,
      phoneNumber: phoneNumber ?? this.phoneNumber,
      dob: dob ?? this.dob,
      educationLevel: educationLevel ?? this.educationLevel,
      userEducation: userEducation ?? this.userEducation,
      previousInstitute: previousInstitute ?? this.previousInstitute,
    );
  }

  String getFullName() {
    var name = firstName!;
    if (middleName != null && middleName!.isNotEmpty) {
      name += " $middleName";
    }
    name += " $lastName";
    return name;
  }
}

class User {
  String? email;
  String? password;
  String? confirmPassword;

  User({
    this.email,
    this.password,
    this.confirmPassword,
  });

  User.fromJson(Map<String, dynamic> json) {
    email = json['email'];
    password = json['password'];
    confirmPassword = json['confirm_password'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['email'] = email;
    data['password'] = password;
    data['confirm_password'] = confirmPassword;
    return data;
  }

  User copyWith({
    String? email,
    String? password,
    String? confirmPassword,
  }) {
    return User(
      email: email ?? this.email,
      password: password ?? this.password,
      confirmPassword: confirmPassword ?? this.confirmPassword,
    );
  }

  Map<String, dynamic> toMap() {
    return <String, dynamic>{
      'email': email,
      'password': password,
      'confirmPassword': confirmPassword,
    };
  }

  factory User.fromMap(Map<String, dynamic> map) {
    return User(
      email: map['email'] != null ? map['email'] as String : null,
      password: map['password'] != null ? map['password'] as String : null,
      confirmPassword: map['confirmPassword'] != null
          ? map['confirmPassword'] as String
          : null,
    );
  }

  @override
  String toString() =>
      'User(email: $email, password: $password, confirmPassword: $confirmPassword)';

  @override
  bool operator ==(covariant User other) {
    if (identical(this, other)) return true;

    return other.email == email &&
        other.password == password &&
        other.confirmPassword == confirmPassword;
  }

  @override
  int get hashCode =>
      email.hashCode ^ password.hashCode ^ confirmPassword.hashCode;
}
