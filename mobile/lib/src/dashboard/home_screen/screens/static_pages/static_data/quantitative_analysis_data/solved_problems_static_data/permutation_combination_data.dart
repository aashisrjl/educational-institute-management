var permutationData = {
  'id': 1,
  'data': [
    {
      'id': 1,
      'title': 'Solved Problems',
      'problem_list': [
        {
          'id': 1,
          'question':
              'In how many ways can a group of 4 men and 4 women be formed out of 7 men and 8 women?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '2450',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '105',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '1170',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': 'None of these',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': 'permutation_solved_1.png',
          'solution': null,
        },
        {
          'id': 1,
          'question':
              'In a hall, 576 chairs are arranged in rows and columns with the number of rows equal to the number of columns. The chairs from one row and one column are removed. How many chairs are removed?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '49',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '47',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '57',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '59',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'Initially, the number of chairs was 576.\nSince the number of rows is equal to the number of columns, let say ‘a.’\na2=576\na=√576\na=√(2^6 × 3^2)\na = 24\nNow, one row and one column are removed.\nHence, the new number of rows and number of columns is equal to\n24 - 1 = 23\nNew number of chairs = 23^2=529\nTherefore, the numbers of chairs removed = 576 - 529 = 47',
        },
        {
          'id': 1,
          'question':
              'How many three-digit numbers can have only two consecutive digits identical is.',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '153',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '162',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '168',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '163',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'When first two consecutive digits are 11, 22 etc. = 9×9=81\nWhen last two consecutive digits are 0,0 = 9\nWhen last two consecutive digits are 11,22, 33,...=9×8=72\nTotal 81 + 9 + 72 = 162',
        },
        {
          'id': 1,
          'question':
              'There are 6 tasks and 6 persons. Task 1 cannot be assigned either to person 1 or to person 2;\ntask 2 must be assigned to either person 3 or person 4. Every person is to be assigned one task.\nIn how many ways can the assignment be done?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '144',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '180',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '192',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '360',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'Based on the given constraints, there will be two cases in which task 1 is either assigned to\none among person 3 or 4 or to one among person 5 or 6\nCase 1:\nAssigning Task 1 to either Person 3 or 4.\nNo. of ways of assigning task 1 = 2 ways\nNo. of ways of assigning task 2 = 1 way\nThe remaining 4 tasks can be assigned among the remaining 4 persons in 4! ways.\nTherefore, Total number of ways = 2 x 1 x 4! = 48\nCase 2:\nAssigning Task 2 to either Person 5 or 6.\nNo. of ways of assigning task 1 = 2 ways\nNo. of ways of assigning task 2 = 2 ways\nThe remaining 4 tasks can be assigned among the remaining 4 persons in 4! ways. Therefore,\nTotal number of ways = 2 x 2 x 4! = 96\nHence, total number of possible arrangements= 48 + 96 = 144.',
        },
        {
          'id': 1,
          'question':
              'A lady gives a dinner party to 5 guests to be selected from 9 friends. The number of ways of forming the party of 5 given that two of the friends will not attend the party together is',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '56',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '126',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '91',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '94',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'There are 9 friends. If two of term do not attend the party together\nTotal no. of ways is select 5 from = 7C5=21 ways\nIf one of them is selected for party, then no. of ways= 2C1× 7C4=70 ways\nTotal no. of ways=21+70=91 ways.',
        },
        {
          'id': 1,
          'question':
              'A question paper has two parts, part A and part B, each containing 10 questions. If the student\nmust choose 8 from part A and 5 from part B, in how many ways does he chooses the\nquestions?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '32670',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '36020',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '11340',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '29450',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'No. of questions in part A=10\nNo. of questions in part B=10\nA student must choose 8 from part A and 5 from part B\nRequired number of ways =(10C8×10C5) =(10C2×10C5) =45×252=11340',
        },
        {
          'id': 1,
          'question':
              'A school has 9 math teachers and 6 science teachers. In how many ways can a team of 4 math\nteachers be formed from them such that the team must contain exactly 1 science teacher?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '800',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '720',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '680',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '504',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'The team should have 4 math teachers. But the team must contain exactly 1 science teacher.\nHence, select 3 math’s teachers from 9 math teachers and select 1 science teachers from 6\nscience teachers.\nNumber of ways this can be done = 9C3 × 6C1\n= {9×8×7}/{3×2×1} × 6\n= 504 / 6 × 6\n= 84 × 6\n=504',
        },
        // {
        //   'id': 1,
        //   'question': 'sssss',
        //   'question_image': null,
        //   'options': null,
        //   'type': 1,
        //   'solution_image': null,
        //   'solution': 'sssss',
        // },
      ],
    },
    // {
    //   'id': 1,
    //   'title': 'Try youself',
    //   'problem_list': [
    //     {
    //       'id': 1,
    //       'type': 2,
    //       'question':
    //           'Consider the set S = {2, 3, 4, ...., 2n+1}, where n is a positive integer larger than 2007. Define X as the average of the odd integers in S and Y as the average of the even integers in S. What is the value of X - Y ?',
    //       'question_image': null,
    //       'options': [
    //         {
    //           'id': 1,
    //           'option_text': '0',
    //           'option_image': null,
    //         },
    //       ],
    //       'solution_image'
    //               'solution':
    //           'Solution: The odd numbers in the set are 3, 5, 7, ...2n+1\nSum of the odd numbers = 3+5+7+...+(2n+1) = n 2 + 2n\nAverage of odd numbers = n 2  +2n/n = n+2\nSum of even numbers = 2 + 4 + 6 + ... + 2n = 2(1+2+3+...+n) = 2*n*(n+1)/2 = n(n+1)\nAverage of even numbers = n(n+1)/n = n+1\nSo, difference between the averages of even and odd numbers = 1',
    //     }
    //   ],
    // }
    {
      'id': 1,
      'title': 'Try youself',
      'problem_list': [
        {
          'id': 1,
          'type': 1,
          'question':
              'A lady gives a dinner party to 5 guests to be selected from nine friends. The number of ways of forming the party of 5, given that two of the friends will not attend the party together is.',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '56',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '126',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '91',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '9',
              'option_image': null,
            },
          ],
          'solution_image': null,
          'solution': null,
        },
        {
          'id': 1,
          'type': 1,
          'question':
              'Three dice are rolled. The number of possible outcomes in which at least one dice shows 5 is.',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '215',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '36',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '125',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '91',
              'option_image': null,
            },
          ],
          'solution_image': null,
          'solution': null,
        },
        {
          'id': 1,
          'type': 1,
          'question':
              'A box contains 2 pink balls, 3 brown balls and 4 blue balls. In how many ways can 3 balls be drawn from the box, if at least one brown ball is to be included in the draw?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '32',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '48',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '64',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '96',
              'option_image': null,
            },
          ],
          'solution_image': null,
          'solution': null,
        },
      ],
    }
  ],
};
