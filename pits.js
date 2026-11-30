// Plant data schema:
//
// pits: [
//   {
//     id: 'R1-1',
//     status: STATUS.HEALTHY,
//     location: {
//       section: 'R1',
//       position: 1
//     },
//     name: {
//       common: 'Common Name',
//       scientific: 'Scientific Name'
//     },
//     coordinates: { x: 100, y: 200 },
//     photos: ['photo1.jpg', 'photo2.jpg'],
//     overrides: {
//       fill: '#ffb000',
//       stroke: '#ff0000'
//     },
//     remark: {
//       title: 'Remark Title',
//       titleColor: '#ff0000',
//       text: 'This is a remark about the pit.'
//     },
//     observation: {
//       '20261123': 'New shoots appeared.'
//     }
//   }
// ]
//
// Notes:
// - status is one of STATUS.HEALTHY, STATUS.WEAK, or STATUS.EMPTY.
// - Empty pits do not have a name.
// - overrides is optional and can contain fill, stroke, or both.
// - remark and observation are optional.
export * from './data.js';
