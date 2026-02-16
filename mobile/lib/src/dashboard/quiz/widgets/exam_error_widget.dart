import 'package:flutter/material.dart';
import 'package:sikai/common/image_constants.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/extension/string_extebsion.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/exam_submission_screen.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class ExamErrorType {
  static const String attempted = "attempted";
  static const String notStarted = "not-started";
  static const String completed = "completed";
}

class ExamErrorWidget extends StatelessWidget {
  final QuizType quizType;
  final String errorType;
  final ExamData examData;
  const ExamErrorWidget(
      {super.key,
      required this.quizType,
      required this.errorType,
      required this.examData});

  @override
  Widget build(BuildContext context) {
    return getErrorWidget(context, errorType);
  }

  Widget getErrorWidget(BuildContext context, String errorType) {
    switch (errorType) {
      case ExamErrorType.attempted:
        return ErrorStateWidget(
          svgPath: SvgConstants.emptyImage,
          exception: "Exam Already Completed",
          exceptionMsg:
              "It looks like you've already completed this exam. Your results are being processed. Stay tuned for the outcome!",
          showButoon: true,
          buttonText: "Check Result Date",
          onButtonPressed: () {
            navigateReplacement(
              context,
              ExamSubmissionScreen(
                examData: examData,
                showDateOnly: true,
              ),
            );
          },
        );
      case ExamErrorType.notStarted:
        return ErrorStateWidget(
          svgPath: SvgConstants.emptyImage,
          exception: "Exam Not Available",
          exceptionMsg:
              "This exam hasn't begun yet. It is scheduled to start on ${"${examData.date!} ${examData.startTime}".toDate().prettyDateTime()}.",
          showButoon: true,
          buttonText: "Go Back",
          onButtonPressed: () {
            Navigator.of(context).pop();
          },
        );
      case ExamErrorType.completed:
        return ErrorStateWidget(
          exception: "Exam Unavailable",
          exceptionMsg:
              "The time to attempt this exam has already ended. Unfortunately, you can no longer take this exam.",
          showButoon: true,
          buttonText: "Go Back",
          onButtonPressed: () {
            Navigator.of(context).pop();
          },
        );
      default:
        return const ErrorStateWidget(
          exceptionMsg:
              "Sorry! something went wrong when fetching the exam please try again",
        );
    }
  }
}
