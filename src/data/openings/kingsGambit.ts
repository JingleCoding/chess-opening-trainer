import type { Opening } from '../../types/opening';

export const kingsGambit: Opening = {
  id: 'kings-gambit',
  name: "King's Gambit",
  eco: 'C30',
  description: 'A swashbuckling romantic-era gambit. White sacrifices a pawn for rapid development and attack.',
  forColor: 'white',
  root: {
    move: 'e4',
    comment: 'Control the center.',
    isMainLine: true,
    children: [{
      move: 'e5',
      comment: 'Black controls d4 and e5.',
      isMainLine: true,
      children: [{
        move: 'f4',
        comment: "The King's Gambit! White offers a pawn to open the f-file and gain a center.",
        isMainLine: true,
        children: [
          {
            move: 'exf4',
            comment: "King's Gambit Accepted — Black takes the pawn.",
            isMainLine: true,
            children: [{
              move: 'Nf3',
              comment: 'Develop the knight and prepare d4.',
              isMainLine: true,
              children: [{
                move: 'g5',
                comment: 'Black tries to hold the extra pawn.',
                isMainLine: true,
                children: [{
                  move: 'h4',
                  comment: 'White attacks the pawn chain.',
                  isMainLine: true,
                  children: [{
                    move: 'g4',
                    comment: 'Black pushes aggressively.',
                    isMainLine: true,
                    children: [{
                      move: 'Ne5',
                      comment: 'White centralizes the knight powerfully.',
                      isMainLine: true,
                      children: []
                    }]
                  }]
                }]
              }]
            }]
          },
          {
            move: 'd5',
            comment: "Falkbeer Counter Gambit — Black strikes back immediately!",
            isMainLine: false,
            children: [{
              move: 'exd5',
              comment: 'White accepts.',
              isMainLine: false,
              children: []
            }]
          }
        ]
      }]
    }]
  }
};
