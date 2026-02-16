import 'package:sikai/src/dashboard/quiz/model/question_model.dart';

class ExamModel {
  String? message;
  List<ExamData>? data;
  bool? success;

  ExamModel({this.message, this.data, this.success});

  ExamModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <ExamData>[];
      json['data'].forEach((v) {
        data!.add(ExamData.fromJson(v));
      });
    }
    success = json['success'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['message'] = message;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    data['success'] = success;
    return data;
  }
}

class ExamData {
  int? id;
  String? name;
  String? date;
  String? startTime;
  String? endTime;
  String? localDate;
  AdmissionTest? admissionTest;
  String? type;
  int? examCenter;
  bool? isRealTimeResult;
  String? scheduledResultTime;
  String? batchNo;
  List<ExamSets>? examSets;
  String? status;
  int? questionCount;
  String? instruction;
  int? examRequestId;

  ExamData(
      {this.id,
      this.name,
      this.date,
      this.startTime,
      this.endTime,
      this.localDate,
      this.admissionTest,
      this.type,
      this.examCenter,
      this.isRealTimeResult,
      this.scheduledResultTime,
      this.batchNo,
      this.examSets,
      this.questionCount,
      this.status,
      this.instruction,
      this.examRequestId});

  ExamData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    date = json['date'];
    startTime = json['start_time'];
    endTime = json['end_time'];
    localDate = json['local_date'];
    admissionTest = json['admission_test_details'] != null
        ? AdmissionTest.fromJson(json['admission_test_details'])
        : null;
    type = json['type'];
    examCenter = json['exam_center'];
    isRealTimeResult = json['is_real_time_result'];
    scheduledResultTime = json['scheduled_result_time'];
    batchNo = json['batch_no'];
    if (json['exam_sets'] != null) {
      examSets = <ExamSets>[];
      json['exam_sets'].forEach((v) {
        examSets!.add(ExamSets.fromJson(v));
      });
    } else if (json['mock_test_set'] != null) {
      examSets = <ExamSets>[];
      json['mock_test_set'].forEach((v) {
        examSets!.add(ExamSets.fromJson(v));
      });
    }
    status = json['status'];
    questionCount = json['question_count'];
    instruction = json['instructions'];
    examRequestId = json['exam_request_id'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['date'] = date;
    data['start_time'] = startTime;
    data['end_time'] = endTime;
    data['local_date'] = localDate;
    if (admissionTest != null) {
      data['admission_test_details'] = admissionTest!.toJson();
    }
    data['type'] = type;
    data['exam_center'] = examCenter;
    data['is_real_time_result'] = isRealTimeResult;
    data['scheduled_result_time'] = scheduledResultTime;
    data['batch_no'] = batchNo;
    if (examSets != null) {
      data['exam_sets'] = examSets!.map((v) => v.toJson()).toList();
    }
    data['status'] = status;
    data['question_count'] = questionCount;
    data["instructions"] = instruction;
    data['exam_request_id'] = examRequestId;
    return data;
  }

  static List<ExamData> listFromJson(List<dynamic>? json) {
    List<ExamData> attendanceList = [];
    for (var each in json ?? []) {
      var examData = ExamData.fromJson(each);
      attendanceList.add(examData);
    }

    return attendanceList;
  }
}

class ExamSets {
  int? exam;
  int? questionSet;

  ExamSets({this.exam, this.questionSet});

  ExamSets.fromJson(Map<String, dynamic> json) {
    exam = json['exam'];
    questionSet = json['question_set'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['exam'] = exam;
    data['question_set'] = questionSet;
    return data;
  }
}
