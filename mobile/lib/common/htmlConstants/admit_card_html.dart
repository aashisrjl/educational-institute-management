import 'package:get/get.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/src/dashboard/exams/model/admit_card_details.dart';

getAdmitCardData(AdmitCardDetails admitCardDetails) {
  return '''
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Saral Pathshala Admit Card</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
        }

        .container {
            max-width: 600px;
            margin: auto;
            padding: 20px;
            border: 1px solid #333;
            text-align: center;
        }

        .header h1,
        .header h2 {
            margin: 0;
        }

        .header h1 {
            font-size: 22px;
        }

        .header h2 {
            font-size: 18px;
        }

        .infoContent {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: left;
            margin-top: 20px;
        }

        .student-image {
            width: 150px;
            height: auto;
            margin: 20px auto;
            border: 2px solid #333;
            border-radius: 8px;
        }

        .left {
            width: 100%;
            padding: 0 20px;
        }

        .left__value {
            display: flex;
            justify-content: space-between;
            padding: 4px 0;
        }

        .left__title {
            font-weight: bold;
            min-width: 120px;
        }

        .ruleContent {
            margin-top: 20px;
            font-size: 14px;
            padding: 10px;
        }

        .ruleContent h2 {
            font-size: 16px;
            text-align: center;
        }

        /* Responsive Design */
        @media (min-width: 768px) {
            .container {
                max-width: 800px;
            }

            .infoContent {
                flex-direction: row;
                justify-content: space-between;
            }

            .left {
                width: 50%;
                text-align: left;
            }

            .right {
                width: 50%;
                display: flex;
                justify-content: end;
                align-items: center;
            }

            .student-image {
                margin: 0;
            }
        }

        /* For mobile view: Reorder to show image on top */
        @media (max-width: 767px) {
            .right {
                order: -1;
            }
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>Saral Pathshala</h1>
            <h2>Presents</h2>
            <h2>${(admitCardDetails.examName ?? "").capitalizeFirst} |
                ${DateTime.parse(admitCardDetails.examDate!).prettyDateMY()}</h2>
        </div>

        <div class="infoContent">
            <!-- Info section comes first in larger screens; order reversed for mobile -->
            <div class="left">
                <div class="left__value">
                    <span class="left__title">Registration No :</span>
                    <span>${admitCardDetails.registrationNumber}</span>
                </div>
                <div class="left__value">
                    <span class="left__title">Symbol No :</span>
                    <span>${admitCardDetails.symbolNo}</span>
                </div>
                <div class="left__value">
                    <span class="left__title">Student Name :</span>
                    <span>${admitCardDetails.studentName}</span>
                </div>
                <div class="left__value">
                    <span class="left__title">Gender :</span>
                    <span>{admitCardDetails.gender?.toLowerCase() == "m" ? "Male" :
                        admitCardDetails.gender?.toLowerCase() == "f" ? "Female" : "Others"}</span>
                </div>
                <div class="left__value">
                    <span class="left__title">Date of Birth :</span>
                    <span>${DateTime.parse(admitCardDetails.dateOfBirth!).prettyDate()}</span>
                </div>
                <div class="left__value">
                    <span class="left__title">Exam Date :</span>
                    <span>${DateTime.parse(admitCardDetails.examDate!).prettyDate()}</span>
                </div>
                <div class="left__value">
                    <span class="left__title">Exam Time :</span>
                    <span>${DateTime.parse("${admitCardDetails.examDate} ${admitCardDetails.examTime}").prettyTime()}</span>
                </div>
            </div>

            <div class="right">
                <img class="student-image" src="${Urls.frontEndMediaImageApi.replaceAll(" image",
      admitCardDetails.photo!)}" alt="Student Photo">
            </div>
        </div>

        ${admitCardDetails.examInstructions != null && admitCardDetails.examInstructions!.isNotEmpty ? ''' <div
            class="ruleContent">
            <h2>
                Examination Regulations to be observed by Examinees
            </h2>
            <div>
                <p>${admitCardDetails.examInstructions}</p>
            </div>
        </div>''' : ""}
    </div>
</body>

</html>
''';
}
