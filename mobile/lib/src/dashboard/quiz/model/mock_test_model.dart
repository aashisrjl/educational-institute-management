import 'package:sikai/src/dashboard/exams/model/exam_model.dart';

class MockResultModel {
  int? totalQuestion;
  int? totalCorrect;
  int? totalInCorrect;
  int? totalAttempted;
  int? totalTime;
  double? totalScore;
  double? fullMarks;
  double? passMarks;
  int? negativeMarking;
  bool? hasNegativeMarking;
  ExamData? examData;

  MockResultModel({
    this.totalQuestion = 0,
    this.totalCorrect = 0,
    this.totalInCorrect = 0,
    this.totalAttempted = 0,
    this.totalTime = 0,
    this.totalScore = 0,
    this.negativeMarking = 0,
    this.hasNegativeMarking = false,
    this.examData,
  });
}
