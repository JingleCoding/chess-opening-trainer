import type { Opening } from '../../types/opening';

export const sicilian: Opening = {
  id: 'sicilian',
  name: 'Sicilian Defense',
  eco: 'B20',
  description: "The most popular response to e4. Black fights for the center asymmetrically, leading to rich, complex positions.",
  forColor: 'black',
  root: {
    move: 'e4',
    comment: "White controls the center. You'll play the Sicilian Defense.",
    isMainLine: true,
    children: [{
      move: 'c5',
      comment: 'The Sicilian! Attack d4 without mirroring the center.',
      isMainLine: true,
      children: [{
        move: 'Nf3',
        comment: 'White develops the knight.',
        isMainLine: true,
        children: [
          {
            move: 'd6',
            comment: 'Najdorf setup — prepare e5 or Nf6.',
            isMainLine: true,
            children: [{
              move: 'd4',
              comment: 'White opens the center.',
              isMainLine: true,
              children: [{
                move: 'cxd4',
                comment: 'Trade the c-pawn for White\'s d-pawn — a key Sicilian theme.',
                isMainLine: true,
                children: [{
                  move: 'Nxd4',
                  comment: 'White recaptures.',
                  isMainLine: true,
                  children: [{
                    move: 'Nf6',
                    comment: 'Develop and attack e4.',
                    isMainLine: true,
                    children: [{
                      move: 'Nc3',
                      comment: 'White develops.',
                      isMainLine: true,
                      children: [{
                        move: 'a6',
                        comment: 'The Najdorf move! Prevent Bb5 and prepare b5.',
                        isMainLine: true,
                        children: []
                      }]
                    }]
                  }]
                }]
              }]
            }]
          },
          {
            move: 'e6',
            comment: 'Kan/Taimanov setup — flexible and solid.',
            isMainLine: false,
            children: [{
              move: 'd4',
              comment: 'White opens the center.',
              isMainLine: false,
              children: [{
                move: 'cxd4',
                comment: 'Exchange pawns.',
                isMainLine: false,
                children: [{
                  move: 'Nxd4',
                  comment: 'White recaptures.',
                  isMainLine: false,
                  children: [{
                    move: 'Nc6',
                    comment: 'Develop the knight — Taimanov variation.',
                    isMainLine: false,
                    children: []
                  }]
                }]
              }]
            }]
          }
        ]
      }]
    }]
  }
};
