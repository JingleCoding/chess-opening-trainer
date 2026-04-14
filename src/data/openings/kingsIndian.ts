import type { Opening } from '../../types/opening';

export const kingsIndian: Opening = {
  id: 'kings-indian',
  name: "King's Indian Defense",
  eco: 'E60',
  description: "A hypermodern defense — Black lets White build a big center and then attacks it from the flanks.",
  forColor: 'black',
  root: {
    move: 'd4',
    comment: "White controls the center with the queen pawn.",
    isMainLine: true,
    children: [{
      move: 'Nf6',
      comment: "Develop the knight — key to the King's Indian.",
      isMainLine: true,
      children: [{
        move: 'c4',
        comment: 'White builds a broad pawn center.',
        isMainLine: true,
        children: [{
          move: 'g6',
          comment: "Prepare to fianchetto the king's bishop.",
          isMainLine: true,
          children: [{
            move: 'Nc3',
            comment: 'White develops.',
            isMainLine: true,
            children: [{
              move: 'Bg7',
              comment: 'Fianchetto the bishop — a powerful diagonal aiming at h8.',
              isMainLine: true,
              children: [{
                move: 'e4',
                comment: 'White takes maximum space.',
                isMainLine: true,
                children: [{
                  move: 'd6',
                  comment: 'Support e5 and keep the center flexible.',
                  isMainLine: true,
                  children: [{
                    move: 'Nf3',
                    comment: 'White completes development.',
                    isMainLine: true,
                    children: [{
                      move: 'O-O',
                      comment: "Castle and prepare e5 — the King's Indian is ready.",
                      isMainLine: true,
                      children: [{
                        move: 'Be2',
                        comment: "White prepares to castle.",
                        isMainLine: true,
                        children: [{
                          move: 'e5',
                          comment: 'Strike in the center! The classic King\'s Indian move.',
                          isMainLine: true,
                          children: []
                        }]
                      }]
                    }]
                  }]
                }]
              }]
            }]
          }]
        }]
      }]
    }]
  }
};
