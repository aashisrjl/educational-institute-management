class SynonymsAntonymsModel {
  bool? success;
  int? id;
  List<SynonymsAntonymsModelData>? data;

  SynonymsAntonymsModel({this.success, this.id, this.data});

  SynonymsAntonymsModel.fromJson(Map<String, dynamic> json) {
    success = json['success'];
    id = json['id'];
    if (json['data'] != null) {
      data = <SynonymsAntonymsModelData>[];
      json['data'].forEach((v) {
        data!.add(SynonymsAntonymsModelData.fromJson(v));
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

class SynonymsAntonymsModelData {
  int? id;
  String? description;
  IdiomList? idiomList;

  SynonymsAntonymsModelData({this.id, this.description, this.idiomList});

  SynonymsAntonymsModelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    description = json['description'];
    idiomList = json['idiom_list'] != null
        ? IdiomList.fromJson(json['idiom_list'])
        : null;
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['description'] = description;
    if (idiomList != null) {
      data['idiom_list'] = idiomList!.toJson();
    }
    return data;
  }
}

class IdiomList {
  int? id;
  List<SynonymAntonymList>? synonymAntonymList;

  IdiomList({this.id, this.synonymAntonymList});

  IdiomList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    if (json['synonym_antonym_list'] != null) {
      synonymAntonymList = <SynonymAntonymList>[];
      json['synonym_antonym_list'].forEach((v) {
        synonymAntonymList!.add(SynonymAntonymList.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    if (synonymAntonymList != null) {
      data['synonym_antonym_list'] =
          synonymAntonymList!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class SynonymAntonymList {
  int? id;
  String? word;
  String? antonym;
  String? synonym;

  SynonymAntonymList({this.id, this.word, this.antonym, this.synonym});

  SynonymAntonymList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    word = json['word'];
    antonym = json['antonym'];
    synonym = json['synonym'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['word'] = word;
    data['antonym'] = antonym;
    data['synonym'] = synonym;
    return data;
  }
}
