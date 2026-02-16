var probabilityData = {
  'id': 1,
  'data': [
    {
      'id': 1,
      'title': 'Solved Problems',
      'problem_list': [
        {
          'id': 1,
          'question':
              'There are two bags A and B, bag A contains 6 red balls, and 10 green balls and ball B contains 4 red balls and 6 green balls. One bag is selected at random; from the selected bag one ball is drawn at random. What is the probability that the ball drawn is red?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '31/80',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '1/4',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '5/13',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '33/65',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'Probability of getting 1 red ball from bag A\n=6C1/16C1 = 3/8\nProbability of getting 1 red ball from bag B\n4C1/10C1=2/5\n∴ required probability = 1/2[3/8+4/10]\n=31/80',
        },
        {
          'id': 1,
          'question':
              'The letters were written on paper slips of the word MEDIAN and put in a bag. If one slip is drawn randomly, what is the probability that it bears the letter D?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '1/6',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '1/12',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '1/5',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '1/9',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'In the word \'MEDIAN\', there is only one D.\nSo, favorable outcomes = number of letter D = 1\nTotal number of possible outcomes = 6\n∴Probability=(favorable outcomes/nTotal number of possible outcomes)=1/6',
        },
        {
          'id': 1,
          'question':
              'A committee of 3 members is to be selected out of 3 men and 2 women. What is the probability that the committee has at least one woman?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '27/130',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '12/25',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '9/10',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '20/33',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'Total number of persons = (3 + 2) = 5\n∴n(S)= 5C3= 5C2=(5 x 4)/(2 x 1)\nLet E be the event of selecting 3 members having at least 1 woman Then, n(E) = n [(1 women and 2 men) or (2 women and 1 man)] = n (1 woman and 2 men) + n (2 women and 1 man)\n= (2C1×3C2) +(2C2×3C1)\n=(2C1×3C1) +(1×3C1)\n= (2×3) +(1×3)\n= (6+3)\n= 9\n∴P(E)=n(e)/n(s)=9/10',
        },
        {
          'id': 1,
          'question':
              'A box contains 2 blue caps, 4 red caps, 5 green caps and 1 yellow cap. If two caps are picked at random, what is the probability that at least one is red?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '1/3',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '16/21',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '19/33',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '1/19',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'P = 1 - (8C2/12C2)\nP = 1 - (28/66)\nP = 38/66\nP = 19/33',
        },
        {
          'id': 1,
          'question':
              'Find the probability that a leap year selected at random will contain 53 Sundays.',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '1/7',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '1/2',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '6/7',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '2',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'We know that a leap year has 366 days.\nWe have 52 weeks and 2 days. So, a leap year has 52 Sundays.\nThe remaining 2days can be,\n(Sunday, Monday), (Monday, Tuesday),(Tuesday, Wednesday),(Wednesday,\nThursday),(Thursday, Friday),(Friday, Saturday),(Saturday, Sunday)We have 7possibilities,\nfrom these possibilities we have two Sundays in it.\nSo, the required probability is 2/7',
        },
        {
          'id': 1,
          'question':
              'One card is drawn from a pack of 52 cards. What is the probability of getting neither a king nor a heart card?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '4/13',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '9/13',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '1/4',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '13/26',
              'option_image': null,
            },
          ],
          'type': 2,
          'solution_image': null,
          'solution':
              'Let H be the event of picking a heart in a deck and K be the event of picking kings in a deck.\nTotal number of cards in a deck =52\nNumber of hearts in a deck =13\nP(H) =13/52=1/4\nNumber of Kings in a deck = 4\nP(k) =4/52 =1/13\nNow, there should be a king of heart is common in both king and heart cards. we must subtract it from the total probability.\nThe probability of getting either heart or king =1/4 + 1/13 - 1/52 =16/52\nThe probability of getting neither heart nor king = 1 - (16/52)\n= 9/13',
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
              'In a bag there are 6 red balls and 9 green balls. Two balls are drawn at random, what is the probability that at least one of the balls drawn is red?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '29/35',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '7/15',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '23/35',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '19/35',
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
              'In a lottery of 50 tickets numbered 1 to 50, two tickets are drawn simultaneously. The probability that both the tickets drawn have prime numbers.',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '1/35',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '16/35',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '7/35',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '3/35',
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
              'John played a game where 5 dice are thrown, what is the probability of rolling not even one pair with 5 dice?',
          'question_image': null,
          'options': [
            {
              'id': 1,
              'option_text': '7/9',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '5/6',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '2/9',
              'option_image': null,
            },
            {
              'id': 1,
              'option_text': '7/8',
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
