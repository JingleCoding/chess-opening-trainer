import type { Opening } from '../../types/opening';

export const italian: Opening = {
  id: 'italian',
  name: 'Italian Game',
  eco: 'C50',
  description: 'A classical opening focusing on fast development and control of the center.',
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
        comment: 'Develop the knight and attack e5.',
        isMainLine: true,
        children: [{
          move: 'Nc6',
          comment: 'Defend e5 with the knight.',
          isMainLine: true,
          children: [{
            move: 'Bc4',
            comment: 'The Italian move — aim the bishop at the f7 weakness.',
            isMainLine: true,
            children: [
              {
                move: 'Bc5',
                comment: 'Giuoco Piano — Black mirrors with their own bishop.',
                isMainLine: true,
                children: [{
                  move: 'c3',
                  comment: 'Prepare d4 to challenge the center.',
                  isMainLine: true,
                  children: [{
                    move: 'Nf6',
                    comment: 'Black develops and attacks e4.',
                    isMainLine: true,
                    children: [{
                      move: 'd4',
                      comment: 'White strikes in the center.',
                      isMainLine: true,
                      children: [{
                        move: 'exd4',
                        comment: 'Black captures, opening lines.',
                        isMainLine: true,
                        children: [{
                          move: 'cxd4',
                          comment: 'White recaptures and gains strong center.',
                          isMainLine: true,
                          children: []
                        }]
                      }]
                    }]
                  }]
                }]
              },
              {
                move: 'Nf6',
                comment: 'Two Knights Defense — aggressive play by Black.',
                isMainLine: false,
                children: [{
                  move: 'Ng5',
                  comment: 'White attacks f7 immediately!',
                  isMainLine: false,
                  children: [{
                    move: 'd5',
                    comment: 'The best counter — Black strikes in the center.',
                    isMainLine: false,
                    children: []
                  }]
                }]
              }
            ]
          }]
        }]
      }]
    }]
  }
};
