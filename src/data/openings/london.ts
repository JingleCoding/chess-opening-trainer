import type { Opening } from '../../types/opening';

export const london: Opening = {
  id: 'london',
  name: 'London System',
  eco: 'D02',
  description: 'A solid, flexible opening for White. Build a strong pawn triangle with d4, Nf3, Bf4.',
  forColor: 'white',
  root: {
    move: 'd4',
    comment: 'Control the center with the queen pawn.',
    isMainLine: true,
    children: [{
      move: 'd5',
      comment: 'Black contests the center.',
      isMainLine: true,
      children: [{
        move: 'Nf3',
        comment: 'Develop the knight toward the center.',
        isMainLine: true,
        children: [{
          move: 'Nf6',
          comment: 'Black develops symmetrically.',
          isMainLine: true,
          children: [{
            move: 'Bf4',
            comment: "The London bishop — active before locking in with e3. White's trademark move.",
            isMainLine: true,
            children: [
              {
                move: 'e6',
                comment: 'Black solidifies the center.',
                isMainLine: true,
                children: [{
                  move: 'e3',
                  comment: 'Support d4 and prepare Bd3.',
                  isMainLine: true,
                  children: [{
                    move: 'Bd6',
                    comment: 'Black challenges the bishop.',
                    isMainLine: true,
                    children: [{
                      move: 'Bg3',
                      comment: 'Retreat the bishop, keeping the diagonal.',
                      isMainLine: true,
                      children: [{
                        move: 'O-O',
                        comment: 'Black castles to safety.',
                        isMainLine: true,
                        children: [{
                          move: 'Bd3',
                          comment: 'White develops the bishop to a strong square.',
                          isMainLine: true,
                          children: []
                        }]
                      }]
                    }]
                  }]
                }]
              },
              {
                move: 'c5',
                comment: 'Black attacks d4 immediately.',
                isMainLine: false,
                children: [{
                  move: 'e3',
                  comment: 'White maintains the center solidly.',
                  isMainLine: false,
                  children: []
                }]
              }
            ]
          }]
        }]
      }]
    }]
  }
};
