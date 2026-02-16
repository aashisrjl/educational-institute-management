class AdmitCardDetails {
  int? examAdmitCard;
  String? registrationNumber;
  String? symbolNo;
  String? studentName;
  String? photo;
  String? gender;
  String? dateOfBirth;
  String? course;
  String? examName;
  String? examDate;
  String? examTime;
  String? examInstructions;
  String? examCenter;

  AdmitCardDetails(
      {this.examAdmitCard,
      this.registrationNumber,
      this.symbolNo,
      this.studentName,
      this.photo,
      this.gender,
      this.dateOfBirth,
      this.course,
      this.examName,
      this.examDate,
      this.examTime,
      this.examInstructions,
      this.examCenter});

  AdmitCardDetails.fromJson(Map<String, dynamic> json) {
    examAdmitCard = json['exam_admit_card'];
    registrationNumber = json['registration_number'];
    symbolNo = json['symbol_no'];
    studentName = json['student_name'];
    photo = json['photo'];
    gender = json['gender'];
    dateOfBirth = json['date_of_birth'];
    course = json['course'];
    examName = json['exam_name'];
    examDate = json['exam_date'];
    examTime = json['exam_time'];
    examCenter = json['exam_center'];
    examInstructions = json['exam_instructions'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['exam_admit_card'] = examAdmitCard;
    data['registration_number'] = registrationNumber;
    data['symbol_no'] = symbolNo;
    data['student_name'] = studentName;
    data['photo'] = photo;
    data['gender'] = gender;
    data['date_of_birth'] = dateOfBirth;
    data['course'] = course;
    data['exam_name'] = examName;
    data['exam_date'] = examDate;
    data['exam_time'] = examTime;
    data['exam_center'] = examCenter;
    data['exam_instructions'] = examInstructions;
    return data;
  }
}
