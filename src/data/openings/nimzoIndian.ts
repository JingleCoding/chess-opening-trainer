import type { Opening } from '../../types/opening';

export const nimzoIndian: Opening = {
  id: 'nimzo-indian',
  name: 'Nimzo-Indian Defense',
  eco: 'E20',
  description: "Black pins the knight with Bb4, preventing e4 and creating lasting pressure on White's structure.",
  forColor: 'black',
  root: {
    move: 'd4',
    comment: 'White controls the center.',
    isMainLine: true,
    children: [{
      move: 'Nf6',
      comment: 'Develop the knight.',
      isMainLine: true,
      children: [{
        move: 'c4',
        comment: 'White expands.',
        isMainLine: true,
        children: [{
          move: 'e6',
          comment: 'Solid center support.',
          isMainLine: true,
          children: [{
            move: 'Nc3',
            comment: "White develops the knight — now Bb4 is available.",
            isMainLine: true,
            children: [{
              move: 'Bb4',
              comment: 'The Nimzo-Indian! Pin the knight and fight for e4.',
              isMainLine: true,
              children: [
                {
                  move: 'e3',
                  comment: 'Rubinstein Variation — solid and popular.',
                  isMainLine: true,
                  children: [{
                    move: 'O-O',
                    comment: 'Castle quickly.',
                    isMainLine: true,
                    children: [{
                      move: 'Bd3',
                      comment: 'White develops the bishop.',
                      isMainLine: true,
                      children: [{
                        move: 'd5',
                        comment: 'Contest the center.',
                        isMainLine: true,
                        children: []
                      }]
                    }]
                  }]
                },
                {
                  move: 'Qc2',
                  comment: 'Classical Variation — White avoids doubled pawns.',
                  isMainLine: false,
                  children: [{
                    move: 'd5',
                    comment: 'Control the center.',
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
  }
};
