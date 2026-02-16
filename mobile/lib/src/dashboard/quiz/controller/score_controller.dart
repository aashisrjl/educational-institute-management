import 'dart:developer';

import 'package:get/get.dart';
import 'package:sikai/api/results_api.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/src/result/model/result_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class ScoreController extends GetxController with StateMixin<dynamic> {
  final ResultsApi _resultsApi = ResultsApi();
  Rxn<ResultModel> resultModel = Rxn();
  RxList<QuestionModel> questions = RxList();

  Future<void> fetchResultDetails({required int resultId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = await _resultsApi.fetchResultDetails(resultId: resultId);

      if (response.runtimeType == CustomException) {
        throw response;
      }
      resultModel.value = ResultModel.fromJson(response.data['data']);
      await getPreview(
          resultModel.value!.exam!, resultModel.value!.questionSetId!);
      change(resultModel.value, status: RxStatus.success());
    } catch (e, s) {
      log("The error is $e, $s");
      change(null, status: RxStatus.error());
    }
  }

  getPreview(int examId, int questionSetId) async {
    try {
      questions.clear();
      var allQuestions = <QuestionModel>[];
      var response = await _resultsApi.fetchResultPreview(
        examId: examId,
        questionSetId: questionSetId,
      );

      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        var previewQuestions =
            QuestionModel.questionsFromJson(response.data['data']);

        //Analyzing Selected Answers
        var index = 0;
        for (var question in previewQuestions) {
          if ((question.hasChild ?? false) &&
              question.children != null &&
              question.children!.isNotEmpty) {
            for (var subQuestion in question.children!) {
              index++;
              subQuestion.index = index;
            }
          } else {
            index++;
            question.index = index;
          }
          allQuestions.add(question);
        }
        questions.addAll(allQuestions);
        return questions;
      }
    } on CustomException catch (e, s) {
      log("Error", error: e, stackTrace: s);
      if (e.message == "No data to show") return [];
      return e;
    } catch (e, s) {
      log("Error", error: e, stackTrace: s);
      return getCustomException(e);
    }
  }

  checkResult(ResultModel result) {
    resultModel.value = result;
    change(null, status: RxStatus.success());
  }
}
