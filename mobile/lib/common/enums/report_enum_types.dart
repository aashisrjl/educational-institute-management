enum ReportTypes {
  spam,
  scam,
  abuse,
  other;

  getDescription() {
    switch (this) {
      case ReportTypes.spam:
        return "Unwanted or Repetitive message";
      case ReportTypes.scam:
        return "Deceptive or misleading message";
      case ReportTypes.abuse:
        return "Threatening, bullying or harmful content";
      case ReportTypes.other:
        return "Concerning content";
    }
  }

  mapToUI() {
    switch (this) {
      case ReportTypes.spam:
        return "Spam";
      case ReportTypes.scam:
        return "Scam";
      case ReportTypes.abuse:
        return "Abuse";
      case ReportTypes.other:
        return "Other";
    }
  }
}