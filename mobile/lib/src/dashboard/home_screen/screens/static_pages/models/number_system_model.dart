class NumberSystemModel {
  bool? success;
  int? id;
  List<NumberSystemModelData>? data;

  NumberSystemModel({this.success, this.id, this.data});

  NumberSystemModel.fromJson(Map<String, dynamic> json) {
    success = json['success'];
    id = json['id'];
    if (json['data'] != null) {
      data = <NumberSystemModelData>[];
      json['data'].forEach((v) {
        data!.add(NumberSystemModelData.fromJson(v));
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

class NumberSystemModelData {
  int? id;
  String? description;
  List<NumericTypes>? numericTypes;
  List<AdditionData>? additionData;

  NumberSystemModelData({this.id, this.description, this.numericTypes});

  NumberSystemModelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    description = json['description'];
    if (json['numeric_types'] != null) {
      numericTypes = <NumericTypes>[];
      json['numeric_types'].forEach((v) {
        numericTypes!.add(NumericTypes.fromJson(v));
      });
    }
    if (json['addition_data'] != null) {
      additionData = <AdditionData>[];
      json['addition_data'].forEach((v) {
        additionData!.add(AdditionData.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['description'] = description;
    if (numericTypes != null) {
      data['numeric_types'] = numericTypes!.map((v) => v.toJson()).toList();
    }
    if (additionData != null) {
      data['addition_data'] = additionData!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class AdditionData {
  int? id;
  String? title;
  bool? listType;
  List<AdditionDataData>? data;

  AdditionData({this.id, this.title, this.listType, this.data});

  AdditionData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    listType = json['list_type'];
    if (json['data'] != null) {
      data = <AdditionDataData>[];
      json['data'].forEach((v) {
        data!.add(AdditionDataData.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    data['list_type'] = listType;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class AdditionDataData {
  String? sentences;
  List<String>? imageList;

  AdditionDataData({this.sentences, this.imageList});

  AdditionDataData.fromJson(Map<String, dynamic> json) {
    sentences = json['sentences'];
    imageList = json['image_list'].cast<String>();
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['sentences'] = sentences;
    data['image_list'] = imageList;
    return data;
  }
}

class NumericTypes {
  int? id;
  String? title;
  String? description;
  List<SubDescription>? subDescription;
  String? notes;
  String? image;

  NumericTypes({this.id, this.title, this.description});

  NumericTypes.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    description = json['description'];
    if (json['sub_description'] != null) {
      subDescription = <SubDescription>[];
      json['sub_description'].forEach((v) {
        subDescription!.add(SubDescription.fromJson(v));
      });
    }
    notes = json['notes'];
    image = json['image'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    data['description'] = description;
    if (subDescription != null) {
      data['sub_description'] = subDescription!.map((v) => v.toJson()).toList();
    }
    data['notes'] = notes;
    data['image'] = image;
    return data;
  }
}

class SubDescription {
  int? id;
  String? title;
  String? data;
  bool? listType;

  SubDescription({this.id, this.title, this.data});

  SubDescription.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    data = json['data'];
    listType = json['list_type'];
  }

  Map<String, dynamic> toJson() {
    Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    data['data'] = this.data;
    data['list_type'] = listType;
    return data;
  }
}
