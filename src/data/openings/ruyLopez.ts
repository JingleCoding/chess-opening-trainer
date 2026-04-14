import type { Opening } from '../../types/opening';

export const ruyLopez: Opening = {
  id: 'ruy-lopez',
  name: 'Ruy Lopez',
  eco: 'C60',
  description: 'One of the oldest and most classic openings. White attacks the knight defending e5 immediately.',
  forColor: 'white',
  root: {
    move: 'e4',
    comment: 'Control the center with the king pawn.',
    isMainLine: true,
    children: [{
      move: 'e5',
      comment: "Black mirrors White's central claim.",
      isMainLine: true,
      children: [{
        move: 'Nf3',
        comment: 'Attack the e5 pawn while developing the knight.',
        isMainLine: true,
        children: [
          {
            move: 'Nc6',
            comment: 'The most common defense — Black defends e5 with a knight.',
            isMainLine: true,
            children: [{
              move: 'Bb5',
              comment: 'The Ruy Lopez! White pins the knight to the king, indirectly attacking e5.',
              isMainLine: true,
              children: [
                {
                  move: 'a6',
                  comment: 'Morphy Defense — Black challenges the bishop immediately.',
                  isMainLine: true,
                  children: [{
                    move: 'Ba4',
                    comment: 'White retreats the bishop to keep the pin.',
                    isMainLine: true,
                    children: [{
                      move: 'Nf6',
                      comment: "Black develops and attacks White's e4 pawn.",
                      isMainLine: true,
                      children: [{
                        move: 'O-O',
                        comment: 'White castles for safety and prepares Re1.',
                        isMainLine: true,
                        children: [{
                          move: 'Be7',
                          comment: 'Black prepares to castle.',
                          isMainLine: true,
                          children: [{
                            move: 'Re1',
                            comment: 'White supports the e4 pawn and prepares d4.',
                            isMainLine: true,
                            children: [{
                              move: 'b5',
                              comment: 'Black pushes the bishop back.',
                              isMainLine: true,
                              children: [{
                                move: 'Bb3',
                                comment: 'The bishop finds a strong diagonal on b3.',
                                isMainLine: true,
                                children: []
                              }]
                            }]
                          }]
                        }]
                      }]
                    }]
                  }]
                },
                {
                  move: 'Nf6',
                  comment: 'Berlin Defense — a solid, drawish option favored at top levels.',
                  isMainLine: false,
                  children: [{
                    move: 'O-O',
                    comment: 'White castles before reacting.',
                    isMainLine: false,
                    children: [{
                      move: 'Nxe4',
                      comment: 'Black captures the e4 pawn — the Berlin endgame begins.',
                      isMainLine: false,
                      children: []
                    }]
                  }]
                }
              ]
            }]
          },
          {
            move: 'Nf6',
            comment: "Petrov's Defense — Black counters immediately rather than defending.",
            isMainLine: false,
            children: [{
              move: 'Nxe5',
              comment: 'White accepts the gambit.',
              isMainLine: false,
              children: []
            }]
          }
        ]
      }]
    }]
  }
};
