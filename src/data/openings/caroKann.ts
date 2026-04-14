import type { Opening } from '../../types/opening';

export const caroKann: Opening = {
  id: 'caro-kann',
  name: 'Caro-Kann Defense',
  eco: 'B10',
  description: "A solid defense where Black prepares d5 with c6, keeping a healthy pawn structure.",
  forColor: 'black',
  root: {
    move: 'e4',
    comment: 'White controls the center.',
    isMainLine: true,
    children: [{
      move: 'c6',
      comment: 'The Caro-Kann! Prepare d5 with solid support.',
      isMainLine: true,
      children: [{
        move: 'd4',
        comment: 'White builds a strong pawn center.',
        isMainLine: true,
        children: [{
          move: 'd5',
          comment: 'Challenge the center now that c6 supports d5.',
          isMainLine: true,
          children: [
            {
              move: 'Nc3',
              comment: 'The Classical variation.',
              isMainLine: true,
              children: [{
                move: 'dxe4',
                comment: 'Black releases the central tension.',
                isMainLine: true,
                children: [{
                  move: 'Nxe4',
                  comment: 'White recaptures with a well-placed knight.',
                  isMainLine: true,
                  children: [{
                    move: 'Bf5',
                    comment: 'Develop the bishop outside the pawn chain — the Classical Caro-Kann.',
                    isMainLine: true,
                    children: [{
                      move: 'Ng3',
                      comment: 'White attacks the bishop.',
                      isMainLine: true,
                      children: [{
                        move: 'Bg6',
                        comment: 'Retreat to safety.',
                        isMainLine: true,
                        children: []
                      }]
                    }]
                  }]
                }]
              }]
            },
            {
              move: 'exd5',
              comment: 'The Exchange variation.',
              isMainLine: false,
              children: [{
                move: 'cxd5',
                comment: 'Recapture, getting a symmetrical but solid structure.',
                isMainLine: false,
                children: []
              }]
            }
          ]
        }]
      }]
    }]
  }
};
