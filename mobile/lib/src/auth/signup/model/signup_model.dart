class SignupModel {
  String? message;
  Data? data;
  bool? success;

  SignupModel({this.message, this.data, this.success});

  SignupModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];

    if (json['data'] != null) {
      data = Data.fromJson(json['data']);
    } else {
      //TODO May be required to be removed
      data = Data(
          user: User(
            email: json["email"],
          ),
          college: json['otp']);
    }

    success = json['success'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['message'] = message;
    if (this.data != null) {
      data['data'] = this.data?.toJson();
    }
    data['success'] = success;
    return data;
  }
}

class Data {
  User? user;
  String? fullName;
  String? address;
  String? college;
  String? phoneNumber;

  Data({
    this.user,
    this.fullName,
    this.address,
    this.college,
    this.phoneNumber,
  });

  Data.fromJson(Map<String, dynamic> json) {
    user = json['user'] != null ? User.fromJson(json['user']) : null;
    fullName = json['full_name'];
    address = json['address'];
    college = json['college'];
    phoneNumber = json['phone_number'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    if (user != null) {
      data['user'] = user!.toJson();
    }
    data['full_name'] = fullName;
    data['address'] = address;
    data['college'] = college;
    data['phone_number'] = phoneNumber;
    return data;
  }
}

class User {
  String? email;

  User({this.email});

  User.fromJson(Map<String, dynamic> json) {
    email = json['email'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['email'] = email;
    return data;
  }
}
