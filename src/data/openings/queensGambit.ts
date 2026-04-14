import type { Opening } from '../../types/opening';

export const queensGambit: Opening = {
  id: 'queens-gambit',
  name: "Queen's Gambit",
  eco: 'D06',
  description: "White offers a pawn to gain central control. One of the most respected openings in chess.",
  forColor: 'white',
  root: {
    move: 'd4',
    comment: 'Control the center.',
    isMainLine: true,
    children: [{
      move: 'd5',
      comment: 'Black contests the center.',
      isMainLine: true,
      children: [{
        move: 'c4',
        comment: "The Queen's Gambit! White attacks d5 and offers a pawn.",
        isMainLine: true,
        children: [
          {
            move: 'e6',
            comment: "Queen's Gambit Declined — Black solidly defends d5.",
            isMainLine: true,
            children: [{
              move: 'Nc3',
              comment: 'Develop the knight and add pressure to d5.',
              isMainLine: true,
              children: [{
                move: 'Nf6',
                comment: 'Black develops the knight.',
                isMainLine: true,
                children: [{
                  move: 'Bg5',
                  comment: 'Pin the knight — the Classical QGD.',
                  isMainLine: true,
                  children: [{
                    move: 'Be7',
                    comment: 'Black unpins.',
                    isMainLine: true,
                    children: [{
                      move: 'e3',
                      comment: 'White solidifies the center.',
                      isMainLine: true,
                      children: []
                    }]
                  }]
                }]
              }]
            }]
          },
          {
            move: 'dxc4',
            comment: "Queen's Gambit Accepted — Black takes the pawn.",
            isMainLine: false,
            children: [{
              move: 'e4',
              comment: 'White grabs the center.',
              isMainLine: false,
              children: []
            }]
          }
        ]
      }]
    }]
  }
};
