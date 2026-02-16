class IdiomsPhrasesModel {
  bool? success;
  int? id;
  List<IdiomsPhrasesModelData>? data;

  IdiomsPhrasesModel({this.success, this.id, this.data});

  IdiomsPhrasesModel.fromJson(Map<String, dynamic> json) {
    success = json['success '];
    id = json['id '];
    if (json['data '] != null) {
      data = <IdiomsPhrasesModelData>[];
      json['data '].forEach((v) {
        data!.add(IdiomsPhrasesModelData.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['success '] = success;
    data['id '] = id;
    if (this.data != null) {
      data['data '] = this.data!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class IdiomsPhrasesModelData {
  String? description;
  List<IdiomList>? idiomList;
  IdiomsSentences? idiomsSentences;

  IdiomsPhrasesModelData({
    this.description,
    this.idiomList,
    this.idiomsSentences,
  });

  IdiomsPhrasesModelData.fromJson(Map<String, dynamic> json) {
    description = json['description'];
    if (json['idiom_list'] != null) {
      idiomList = <IdiomList>[];
      json['idiom_list'].forEach((v) {
        idiomList!.add(IdiomList.fromJson(v));
      });
    }
    idiomsSentences = json['idioms_sentences'] != null
        ? IdiomsSentences.fromJson(json['idioms_sentences'])
        : null;
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['description'] = description;
    if (idiomList != null) {
      data['idiom_list'] = idiomList!.map((v) => v.toJson()).toList();
    }
    if (idiomsSentences != null) {
      data['idioms_sentences'] = idiomsSentences!.toJson();
    }
    return data;
  }
}

class IdiomList {
  int? id;
  List<Idioms>? idioms;
  String? title;

  IdiomList({this.id, this.idioms, this.title});

  IdiomList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    if (json['idioms'] != null) {
      idioms = <Idioms>[];
      json['idioms'].forEach((v) {
        idioms!.add(Idioms.fromJson(v));
      });
    }
    title = json['title'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    if (idioms != null) {
      data['idioms'] = idioms!.map((v) => v.toJson()).toList();
    }
    data['title'] = title;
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

class IdiomsSentences {
  int? id;
  String? title;
  List<SentenceList>? sentenceList;

  IdiomsSentences({this.id, this.title, this.sentenceList});

  IdiomsSentences.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    if (json['sentence_list'] != null) {
      sentenceList = <SentenceList>[];
      json['sentence_list'].forEach((v) {
        sentenceList!.add(SentenceList.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    if (sentenceList != null) {
      data['sentence_list'] = sentenceList!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class SentenceList {
  int? id;
  String? sentence;

  SentenceList({this.id, this.sentence});

  SentenceList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    sentence = json['sentence'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['sentence'] = sentence;
    return data;
  }
}
