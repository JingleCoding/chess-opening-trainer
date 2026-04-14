import type { Opening } from '../../types/opening';

export const scotch: Opening = {
  id: 'scotch',
  name: 'Scotch Game',
  eco: 'C44',
  description: 'White opens the center early with d4, leading to sharp, open play.',
  forColor: 'white',
  root: {
    move: 'e4',
    comment: 'Control the center.',
    isMainLine: true,
    children: [{
      move: 'e5',
      comment: 'Black matches in the center.',
      isMainLine: true,
      children: [{
        move: 'Nf3',
        comment: 'Develop the knight.',
        isMainLine: true,
        children: [{
          move: 'Nc6',
          comment: 'Defend e5.',
          isMainLine: true,
          children: [{
            move: 'd4',
            comment: 'The Scotch — challenge the center immediately!',
            isMainLine: true,
            children: [{
              move: 'exd4',
              comment: 'Black captures in the center.',
              isMainLine: true,
              children: [{
                move: 'Nxd4',
                comment: 'White recaptures with the knight, reaching the Scotch position.',
                isMainLine: true,
                children: [
                  {
                    move: 'Nf6',
                    comment: 'The most active response — develop and attack e4.',
                    isMainLine: true,
                    children: [{
                      move: 'Nxc6',
                      comment: 'White trades to gain time.',
                      isMainLine: true,
                      children: [{
                        move: 'bxc6',
                        comment: 'Black recaptures, getting a strong pawn center.',
                        isMainLine: true,
                        children: [{
                          move: 'e5',
                          comment: 'White gains space in the center.',
                          isMainLine: true,
                          children: []
                        }]
                      }]
                    }]
                  },
                  {
                    move: 'Bc5',
                    comment: 'Classical approach — develop the bishop to an active square.',
                    isMainLine: false,
                    children: [{
                      move: 'Be3',
                      comment: 'White challenges the bishop.',
                      isMainLine: false,
                      children: []
                    }]
                  }
                ]
              }]
            }]
          }]
        }]
      }]
    }]
  }
};
