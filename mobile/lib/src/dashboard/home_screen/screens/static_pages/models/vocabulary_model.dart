import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/passage_comprehension_completion_model.dart';

class VocabularyModel {
  bool? success;
  int? id;
  List<VocabularyModelData>? data;

  VocabularyModel({this.success, this.id, this.data});

  VocabularyModel.fromJson(Map<String, dynamic> json) {
    success = json['success'];
    id = json['id'];
    if (json['data'] != null) {
      data = <VocabularyModelData>[];
      json['data'].forEach((v) {
        data!.add(VocabularyModelData.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['success'] = success;
    data['id'] = id;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class VocabularyModelData {
  String? description;
  List<PassageList>? practiseQuestions;
  List<SpeechCompositionList>? speechCompositionList;
  ExtraWordVocabulary? extraWordVocabulary;

  VocabularyModelData({
    this.description,
    this.practiseQuestions,
    this.speechCompositionList,
    this.extraWordVocabulary,
  });

  VocabularyModelData.fromJson(Map<String, dynamic> json) {
    description = json['description'];
    if (json['practise_questions'] != null) {
      practiseQuestions = <PassageList>[];
      json['practise_questions'].forEach((v) {
        practiseQuestions!.add(PassageList.fromJson(v));
      });
    }
    if (json['speech_composition_list'] != null) {
      speechCompositionList = <SpeechCompositionList>[];
      json['speech_composition_list'].forEach((v) {
        speechCompositionList!.add(SpeechCompositionList.fromJson(v));
      });
    }
    extraWordVocabulary = json['extra_word_vocabulary'] != null
        ? ExtraWordVocabulary.fromJson(json['extra_word_vocabulary'])
        : null;
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['description'] = description;
    if (practiseQuestions != null) {
      data['practise_questions'] =
          practiseQuestions!.map((v) => v.toJson()).toList();
    }
    if (speechCompositionList != null) {
      data['speech_composition_list'] =
          speechCompositionList!.map((v) => v.toJson()).toList();
    }
    if (extraWordVocabulary != null) {
      data['extra_word_vocabulary'] = extraWordVocabulary!.toJson();
    }
    return data;
  }
}

class PractiseQuestions {
  int? id;
  String? title;
  String? description;
  List<Questions>? questions;

  PractiseQuestions({this.id, this.title, this.description, this.questions});

  PractiseQuestions.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    description = json['description'];
    if (json['questions'] != null) {
      questions = <Questions>[];
      json['questions'].forEach((v) {
        questions!.add(Questions.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    data['description'] = description;
    if (questions != null) {
      data['questions'] = questions!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class Questions {
  int? id;
  String? title;
  int? answerId;
  String? explanation;
  List<Options>? options;

  Questions({
    this.id,
    this.title,
    this.answerId,
    this.explanation,
    this.options,
  });

  Questions.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    answerId = json['answer_id'];
    explanation = json['explanation'];
    if (json['options'] != null) {
      options = <Options>[];
      json['options'].forEach((v) {
        options!.add(Options.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    data['answer_id'] = answerId;
    data['explanation'] = explanation;
    if (options != null) {
      data['options'] = options!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class Options {
  int? id;
  String? optionText;

  Options({this.id, this.optionText});

  Options.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    optionText = json['option_text'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['option_text'] = optionText;
    return data;
  }
}

class SpeechCompositionList {
  int? id;
  String? title;
  List<CompositionList>? compositionList;

  SpeechCompositionList({this.id, this.title, this.compositionList});

  SpeechCompositionList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    if (json['composition_list'] != null) {
      compositionList = <CompositionList>[];
      json['composition_list'].forEach((v) {
        compositionList!.add(CompositionList.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    if (compositionList != null) {
      data['composition_list'] =
          compositionList!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class CompositionList {
  int? id;
  String? label;

  CompositionList({this.id, this.label});

  CompositionList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    label = json['label'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['label'] = label;

    return data;
  }
}

class ExtraWordVocabulary {
  int? id;
  List<SingleWords>? singleWords;
  ExtraVocabulary? extraVocabulary;

  ExtraWordVocabulary({this.id, this.singleWords, this.extraVocabulary});

  ExtraWordVocabulary.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    if (json['single_words'] != null) {
      singleWords = <SingleWords>[];
      json['single_words'].forEach((v) {
        singleWords!.add(SingleWords.fromJson(v));
      });
    }
    extraVocabulary = json['extra_vocabulary'] != null
        ? ExtraVocabulary.fromJson(json['extra_vocabulary'])
        : null;
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    if (singleWords != null) {
      data['single_words'] = singleWords!.map((v) => v.toJson()).toList();
    }
    if (extraVocabulary != null) {
      data['extra_vocabulary'] = extraVocabulary!.toJson();
    }
    return data;
  }
}

class SingleWords {
  int? id;
  String? label;

  SingleWords({this.id, this.label});

  SingleWords.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    label = json['label'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['label'] = label;
    return data;
  }
}

class ExtraVocabulary {
  int? id;
  String? title;
  List<Idioms>? idioms;

  ExtraVocabulary({this.id, this.title, this.idioms});

  ExtraVocabulary.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    if (json['idioms'] != null) {
      idioms = <Idioms>[];
      json['idioms'].forEach((v) {
        idioms!.add(Idioms.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    if (idioms != null) {
      data['idioms'] = idioms!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class Idioms {
  int? id;
  String? idiom;
  String? synonym;

  Idioms({this.id, this.idiom, this.synonym});

  Idioms.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    idiom = json['idiom'];
    synonym = json['synonym'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['idiom'] = idiom;
    data['synonym'] = synonym;
    return data;
  }
}
