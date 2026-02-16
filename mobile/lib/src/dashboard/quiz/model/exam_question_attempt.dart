class ExamQuestionAttemptModel {
  int? exam;
  int? user;
  int? question;
  int? answerOption;
  bool? isCorrect;

  ExamQuestionAttemptModel(
      {this.exam, this.user, this.question, this.answerOption});

  ExamQuestionAttemptModel.fromJson(Map<String, dynamic> json) {
    exam = json['exam'];
    user = json['user'];
    question = json['question'];
    answerOption = json['answer_option'];
    isCorrect = json['is_correct'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['exam'] = exam;
    data['user'] = user;
    data['question'] = question;
    data['answer_option'] = answerOption;
    data['is_correct'] = isCorrect;
    return data;
  }

  static List<ExamQuestionAttemptModel> listFromJson(Iterable<dynamic> json) {
    return List.from(json)
        .map(
          (e) => ExamQuestionAttemptModel.fromJson(e),
        )
        .toList();
  }
}
