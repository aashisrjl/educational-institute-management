var dummyFaqs = [
  {
    "question": "How do I reset my password?",
    "answer":
        "You can reset your password by clicking on 'Forgot password?' at the login screen and following the instructions sent to your registered email address."
  },
  {
    "question": "What payment methods are accepted?",
    "answer":
        "We accept various payment methods including credit cards, debit cards, and PayPal."
  },
  {
    "question": "How do I update my profile information?",
    "answer":
        "You can update your profile information by navigating to your account settings and selecting 'Edit Profile.'"
  },
  {
    "question": "Where can I find your privacy policy?",
    "answer":
        "Our privacy policy can be found at the footer of our website under the 'Privacy Policy' link."
  },
  {
    "question": "What should I do if I encounter a problem with the app?",
    "answer":
        "If you encounter a problem, please contact our support team through the 'Help' section in the app or by emailing support@example.com."
  },
  {
    "question": "Can I change the language of the app?",
    "answer":
        "Yes, you can change the language settings from the app's menu under 'Settings' > 'Language Options.'"
  },
  {
    "question": "Is there a way to track my order?",
    "answer":
        "Yes, once your order has been shipped, you will receive a tracking link via email that allows you to track its status in real-time."
  },
  {
    "question": "Do you offer refunds?",
    "answer":
        "Yes, we offer refunds on certain conditions. Please refer to our refund policy linked at the bottom of our homepage for more details."
  },
  {
    "question": "How do I unsubscribe from your newsletter?",
    "answer":
        "You can unsubscribe from our newsletter by clicking the 'Unsubscribe' link at the bottom of the newsletter."
  },
  {
    "question": "What are the terms of service?",
    "answer":
        "Our terms of service can be found at the footer of our website under the 'Terms of Service' link."
  }
];

var dummyContactUs = [
  {
    "heading": "Email",
    "description":
        "Contact us at info@saralpathshala.com for any inquiries or support issues."
  },
  {
    "heading": "Address",
    "description": "Visit us at Bagbazar, Kathmandu, Nepal."
  },
  {
    "heading": "Phone",
    "description":
        "Reach out to us by phone at 98xxxxxxx, 98XXXXXXXX for immediate assistance."
  }
];

var dummyMapData = [
  {
    "longitude": "27.7058155",
    "latitude": "85.3199545",
  }
];

var dummyQuestionModel = [
  {
    "id": "Section 1",
    "description": "What is the capital of France?",
    "subquestions": [
      {
        "parentQuestion": "Q1",
        "parentQuestionImage": "image_url_parent.jpg",
        "id": 1,
        "questionid": "SQ1-1",
        "question": "What river flows through Paris?",
        "answerId": "A1",
        "options": [
          {"optionId": "A1", "optionValue": "Seine"},
          {"optionId": "A2", "optionValue": "Rhine"},
          {"optionId": "A3", "optionValue": "Thames"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 1,
          "description":
              "The Seine is the major river that flows through Paris, the capital of France."
        }
      },
      {
        "parentQuestion": "Q1",
        "parentQuestionImage": "image_url_parent.jpg",
        "id": 2,
        "questionid": "SQ1-2",
        "question": "Which monument is a symbol of Paris?",
        "answerId": "A1",
        "options": [
          {"optionId": "A1", "optionValue": "Eiffel Tower"},
          {"optionId": "A2", "optionValue": "Louvre Museum"},
          {"optionId": "A3", "optionValue": "Arc de Triomphe"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 2,
          "description":
              "The Eiffel Tower is one of the most recognizable landmarks and symbols of Paris."
        }
      },
      {
        "parentQuestion": "Q1",
        "parentQuestionImage": "image_url_parent.jpg",
        "id": 3,
        "questionid": "SQ1-3",
        "question": "Which area is known for its bohemian lifestyle in Paris?",
        "answerId": "A3",
        "options": [
          {"optionId": "A1", "optionValue": "La Defense"},
          {"optionId": "A2", "optionValue": "Marais"},
          {"optionId": "A3", "optionValue": "Montmartre"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 3,
          "description":
              "Montmartre is renowned for its artistic history and bohemian lifestyle."
        }
      },
      {
        "parentQuestion": "Q1",
        "parentQuestionImage": "image_url_parent.jpg",
        "id": 4,
        "questionid": "SQ1-4",
        "question":
            "Which Parisian cathedral is famous for its Gothic architecture?",
        "answerId": "A1",
        "options": [
          {"optionId": "A1", "optionValue": "Notre Dame"},
          {"optionId": "A2", "optionValue": "Sainte-Chapelle"},
          {"optionId": "A3", "optionValue": "Sacré-Cœur"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 4,
          "description":
              "Notre Dame Cathedral is noted for its stunning Gothic architecture."
        }
      },
      {
        "parentQuestion": "Q1",
        "parentQuestionImage": "image_url_parent.jpg",
        "id": 5,
        "questionid": "SQ1-5",
        "question": "What is the main airport in Paris?",
        "answerId": "A2",
        "options": [
          {"optionId": "A1", "optionValue": "Orly Airport"},
          {"optionId": "A2", "optionValue": "Charles de Gaulle Airport"},
          {"optionId": "A3", "optionValue": "Beauvais Airport"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 5,
          "description":
              "Charles de Gaulle Airport is the main international airport serving Paris."
        }
      }
    ]
  },
  {
    "id": "Section 2",
    "description": "What is the highest mountain in the world?",
    "subquestions": [
      {
        "parentQuestion": "Q2",
        "parentQuestionImage": "image_url_parent2.jpg",
        "id": 6,
        "questionid": "SQ2-1",
        "question": "Which mountain range is Mount Everest located in?",
        "answerId": "A1",
        "options": [
          {"optionId": "A1", "optionValue": "Himalayas"},
          {"optionId": "A2", "optionValue": "Andes"},
          {"optionId": "A3", "optionValue": "Rockies"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 6,
          "description": "Mount Everest is located in the Himalayas."
        }
      },
      {
        "parentQuestion": "Q2",
        "parentQuestionImage": "image_url_parent2.jpg",
        "id": 7,
        "questionid": "SQ2-2",
        "question": "What is the elevation of Mount Everest?",
        "answerId": "A1",
        "options": [
          {"optionId": "A1", "optionValue": "8,848 meters"},
          {"optionId": "A2", "optionValue": "7,920 meters"},
          {"optionId": "A3", "optionValue": "9,002 meters"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 7,
          "description":
              "Mount Everest stands at an elevation of approximately 8,848 meters."
        }
      },
      {
        "parentQuestion": "Q2",
        "parentQuestionImage": "image_url_parent2.jpg",
        "id": 8,
        "questionid": "SQ2-3",
        "question":
            "Which country is Mount Everest most commonly associated with?",
        "answerId": "A1",
        "options": [
          {"optionId": "A1", "optionValue": "Nepal"},
          {"optionId": "A2", "optionValue": "India"},
          {"optionId": "A3", "optionValue": "China"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 8,
          "description":
              "Mount Everest is most commonly associated with Nepal, although it is also on the border with Tibet."
        }
      },
      {
        "parentQuestion": "Q2",
        "parentQuestionImage": "image_url_parent2.jpg",
        "id": 9,
        "questionid": "SQ2-4",
        "question":
            "Who were the first confirmed climbers to reach the summit of Mount Everest?",
        "answerId": "A1",
        "options": [
          {
            "optionId": "A1",
            "optionValue": "Edmund Hillary and Tenzing Norgay"
          },
          {"optionId": "A2", "optionValue": "Chris Bonington and Doug Scott"},
          {
            "optionId": "A3",
            "optionValue": "Reinhold Messner and Peter Habeler"
          }
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 9,
          "description":
              "Edmund Hillary from New Zealand and Tenzing Norgay from Nepal were the first confirmed climbers to reach the summit of Mount Everest."
        }
      },
      {
        "parentQuestion": "Q2",
        "parentQuestionImage": "image_url_parent2.jpg",
        "id": 10,
        "questionid": "SQ2-5",
        "question":
            "What major challenge do climbers face when ascending Mount Everest?",
        "answerId": "A3",
        "options": [
          {"optionId": "A1", "optionValue": "Wildlife"},
          {"optionId": "A2", "optionValue": "Lost paths"},
          {"optionId": "A3", "optionValue": "Thin air/lack of oxygen"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 10,
          "description":
              "One of the major challenges faced by climbers on Mount Everest is the thin air and lack of oxygen at high altitudes."
        }
      }
    ]
  },
  {
    "id": "Section 3",
    "description": "Explore the depths of the ocean",
    "subquestions": [
      {
        "parentQuestion": "Q3",
        "parentQuestionImage": "https://picsum.photos/200/300",
        "id": 11,
        "questionid": "SQ3-1",
        "question": "What percentage of the ocean is unexplored by humans?",
        "answerId": "A2",
        "options": [
          {
            "optionId": "A1",
            "optionValue": "35%",
          },
          {"optionId": "A2", "optionValue": "80%"},
          {"optionId": "A3", "optionValue": "65%"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 11,
          "description":
              "It is estimated that more than 80% of the ocean remains unexplored and unseen by humans."
        }
      },
      {
        "parentQuestion": "Q3",
        "parentQuestionImage": null,
        "id": 12,
        "questionid": "SQ3-2",
        "question": "Which is the deepest part of the world's oceans?",
        "answerId": "A1",
        "options": [
          {"optionId": "A1", "optionValue": "Mariana Trench"},
          {"optionId": "A2", "optionValue": "Tonga Trench"},
          {"optionId": "A3", "optionValue": "Java Trench"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 12,
          "description":
              "The Mariana Trench is the deepest part of the world's oceans."
        }
      },
      {
        "parentQuestion": "Q3",
        "parentQuestionImage": "https://picsum.photos/200/300",
        "id": 13,
        "questionid": "SQ3-3",
        "question":
            "What is the largest living structure on Earth, located in the ocean?",
        "answerId": "A1",
        "options": [
          {"optionId": "A1", "optionValue": "Great Barrier Reef"},
          {"optionId": "A2", "optionValue": "Sargasso Sea"},
          {"optionId": "A3", "optionValue": "Kelp Forest"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 13,
          "description":
              "The Great Barrier Reef is the largest living structure on Earth, and it is located in the ocean."
        }
      },
      {
        "parentQuestion": "Q3",
        "parentQuestionImage": null,
        "id": 14,
        "questionid": "SQ3-4",
        "question": "What oceanic zone is characterized by complete darkness?",
        "answerId": "A3",
        "options": [
          {"optionId": "A1", "optionValue": "Epipelagic"},
          {"optionId": "A2", "optionValue": "Mesopelagic"},
          {"optionId": "A3", "optionValue": "Bathypelagic"}
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 14,
          "description":
              "The Bathypelagic zone is characterized by complete darkness and is found deep in the ocean."
        }
      },
      {
        "parentQuestion": "Q3",
        "parentQuestionImage": "https://picsum.photos/200/300",
        "id": 15,
        "questionid": "SQ3-5",
        "question": "Which ocean is known as the 'hurricane alley'?",
        "answerId": "A1",
        "options": [
          {
            "optionId": "A1",
            "optionValue": "Atlantic Ocean",
            "answerImage": "https://picsum.photos/200"
          },
          {
            "optionId": "A2",
            "optionValue": "Indian Ocean",
            "answerImage": "https://picsum.photos/200"
          },
          {
            "optionId": "A3",
            "optionValue": "Pacific Ocean",
            "answerImage": "https://picsum.photos/200"
          }
        ],
        "selectedAnswer": null,
        "solution": {
          "id": 15,
          "description":
              "The Atlantic Ocean is often referred to as 'hurricane alley' due to the frequency of hurricanes that occur there."
        }
      }
    ]
  }
];

var dummyCollegeData = <String, dynamic>{
  "message": "University faculties data retrieved successfully.",
  "data": [
    {
      "id": 1,
      "name": "Engineering and Technology",
      "code": "ENG",
      "faculty": [
        {
          "id": 101,
          "name": "Computer Science",
          "code": "CS",
          "colorCode": "#FF5733",
          "collegeCount": 5,
          "sequenceNumber": 1
        },
        {
          "id": 102,
          "name": "Electrical Engineering",
          "code": "EE",
          "colorCode": "#33CFFF",
          "collegeCount": 3,
          "sequenceNumber": 2
        },
        {
          "id": 103,
          "name": "Mechanical Engineering",
          "code": "ME",
          "colorCode": "#CCCCFF",
          "collegeCount": 4,
          "sequenceNumber": 3
        }
      ],
      "sequenceNumber": 1
    },
    {
      "id": 2,
      "name": "Business Administration",
      "code": "BUS",
      "faculty": [
        {
          "id": 201,
          "name": "Marketing",
          "code": "MKT",
          "colorCode": "#F4D03F",
          "collegeCount": 4,
          "sequenceNumber": 1
        },
        {
          "id": 202,
          "name": "Accounting",
          "code": "ACC",
          "colorCode": "#884EA0",
          "collegeCount": 2,
          "sequenceNumber": 2
        },
        {
          "id": 203,
          "name": "Human Resources",
          "code": "HR",
          "colorCode": "#3498DB",
          "collegeCount": 3,
          "sequenceNumber": 3
        }
      ],
      "sequenceNumber": 2
    },
    {
      "id": 3,
      "name": "Arts and Humanities",
      "code": "ART",
      "faculty": [
        {
          "id": 301,
          "name": "Philosophy",
          "code": "PHI",
          "colorCode": "#9B59B6",
          "collegeCount": 2,
          "sequenceNumber": 1
        },
        {
          "id": 302,
          "name": "Literature",
          "code": "LIT",
          "colorCode": "#E74C3C",
          "collegeCount": 3,
          "sequenceNumber": 2
        },
        {
          "id": 303,
          "name": "History",
          "code": "HIS",
          "colorCode": "#2ECC71",
          "collegeCount": 3,
          "sequenceNumber": 3
        }
      ],
      "sequenceNumber": 3
    }
  ],
  "success": true
};

var dummyTopCollege = {
  "message": "List of colleges fetched successfully",
  "data": {
    "count": 4,
    "page_count": 1,
    "next": null,
    "previous": null,
    "results": [
      {
        "id": 1,
        "college_name": "Tech University",
        "college_id": 1001,
        "sequence_number": 1,
        "url": "https://www.techuniversity.edu",
        "address": "123 Tech Avenue, Innovation City, 98765"
      },
      {
        "id": 2,
        "college_name": "Global Science College",
        "college_id": 1002,
        "sequence_number": 2,
        "url": "https://www.globalsciencecollege.edu",
        "address": "456 Research Road, Scholar Town, 12345"
      },
      {
        "id": 3,
        "college_name": "Arts & Humanities Institute",
        "college_id": 1003,
        "sequence_number": 3,
        "url": "https://www.arts-humanities.edu",
        "address": "789 Creative Blvd, Artistic City, 54321"
      },
      {
        "id": 4,
        "college_name": "Engineering & Technology Academy",
        "college_id": 1004,
        "sequence_number": 4,
        "url": "https://www.engtechacademy.edu",
        "address": "321 Innovation Drive, Tech Town, 65432"
      }
    ]
  },
  "success": true
};
