import type { Opening } from '../../types/opening';

export const french: Opening = {
  id: 'french',
  name: 'French Defense',
  eco: 'C00',
  description: 'A solid, strategic defense. Black builds a strong pawn chain and fights back on the queenside.',
  forColor: 'black',
  root: {
    move: 'e4',
    comment: "White controls the center.",
    isMainLine: true,
    children: [{
      move: 'e6',
      comment: 'The French Defense — prepare d5 next move.',
      isMainLine: true,
      children: [{
        move: 'd4',
        comment: 'White builds a strong center.',
        isMainLine: true,
        children: [{
          move: 'd5',
          comment: 'Challenge the center! Black will fight for d5.',
          isMainLine: true,
          children: [
            {
              move: 'Nc3',
              comment: 'The Classical variation.',
              isMainLine: true,
              children: [{
                move: 'Nf6',
                comment: 'Develop and attack e4.',
                isMainLine: true,
                children: [{
                  move: 'Bg5',
                  comment: 'Pin the knight — Classical French.',
                  isMainLine: true,
                  children: [{
                    move: 'Be7',
                    comment: 'Unpin and prepare to castle.',
                    isMainLine: true,
                    children: [{
                      move: 'e5',
                      comment: 'White advances — a typical French position.',
                      isMainLine: true,
                      children: [{
                        move: 'Nfd7',
                        comment: 'The knight retreats but will support c5.',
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
              comment: 'The Exchange variation — simplifies the position.',
              isMainLine: false,
              children: [{
                move: 'exd5',
                comment: 'Recapture, keeping a symmetrical structure.',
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
