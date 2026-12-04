export const STATUS = {
  HEALTHY: "healthy",
  WEAK: "weak",
  EMPTY: "empty",
};

export const STATUS_STYLES = {
  [STATUS.HEALTHY]: { fill: "#32b900", stroke: "#17212b" },
  [STATUS.WEAK]: { fill: "#ff0000", stroke: "#17212b" },
  [STATUS.EMPTY]: { fill: "#ffffff", stroke: "#17212b" },
};

// Plant data schema:
//
// pits: [
//   {
//     id: 'R1-1',
//     plantationDate: '20261123',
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

export const pits = [
  {
    id: "AVENUE-1",
    coordinates: {
      x: 258,
      y: 514,
    },
    photos: ["AVENUE-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "AVENUE",
      position: 1,
    },
    name: {
      common: "Kanchan",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "AVENUE-2",
    coordinates: {
      x: 277,
      y: 442,
    },
    photos: ["AVENUE-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "AVENUE",
      position: 2,
    },
    name: {
      common: "Tabebuia rosea",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "AVENUE-3",
    coordinates: {
      x: 296,
      y: 370,
    },
    photos: ["AVENUE-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "AVENUE",
      position: 3,
    },
    name: {
      common: "Kanchan",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "AVENUE-4",
    coordinates: {
      x: 313,
      y: 300,
    },
    photos: ["AVENUE-4_20261123.webp", "AVENUE-4_20261127.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "AVENUE",
      position: 4,
    },
    name: {
      common: "Palash",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "AVENUE-5",
    coordinates: {
      x: 332,
      y: 229,
    },
    photos: ["AVENUE-5_20260924.webp", "AVENUE-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "AVENUE",
      position: 5,
    },
    name: {
      common: "Golden Shower",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "AVENUE-6",
    coordinates: {
      x: 350,
      y: 158,
    },
    photos: ["AVENUE-6_20260924.webp", "AVENUE-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "AVENUE",
      position: 6,
    },
    name: {
      common: "Pink Shower",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "AVENUE-7",
    coordinates: {
      x: 369,
      y: 87,
    },
    photos: ["AVENUE-7_20260924.webp", "AVENUE-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "AVENUE",
      position: 7,
    },
    name: {
      common: "Akash Mallige",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R1-1",
    coordinates: {
      x: 320,
      y: 542,
    },
    photos: ["R1-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R1",
      position: 1,
    },
    name: {
      common: "Cluster Fig",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R1-2",
    coordinates: {
      x: 375,
      y: 548,
    },
    photos: ["R1-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R1",
      position: 2,
    },
    name: {
      common: "Jamun",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R1-3",
    coordinates: {
      x: 431,
      y: 554,
    },
    photos: ["R1-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R1",
      position: 3,
    },
    name: {
      common: "Guava",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R1-4",
    coordinates: {
      x: 487,
      y: 564,
    },
    photos: ["R1-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R1",
      position: 4,
    },
    name: {
      common: "Curry Leaves",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R1-5",
    coordinates: {
      x: 532,
      y: 599,
    },
    photos: ["R1-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R1",
      position: 5,
    },
    name: {
      common: "Tabebuia pallida",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R1-6",
    coordinates: {
      x: 574,
      y: 638,
    },
    photos: ["R1-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R1",
      position: 6,
    },
    name: {
      common: "Avocado",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R2-1",
    coordinates: {
      x: 345,
      y: 455,
    },
    photos: ["R2-1_20260826.webp", "R2-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R2",
      position: 1,
    },
    name: {
      common: "Sampige",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R2-2",
    coordinates: {
      x: 398,
      y: 462,
    },
    photos: ["R2-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R2",
      position: 2,
    },
    name: {
      common: "Rudraksh",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R2-3",
    coordinates: {
      x: 453,
      y: 473,
    },
    photos: ["R2-3_20260826.webp", "R2-3_20260924.webp", "R2-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R2",
      position: 3,
    },
    name: {
      common: "Akash Mallige",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R2-4",
    coordinates: {
      x: 508,
      y: 491,
    },
    photos: ["R2-4_20260826.webp", "R2-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R2",
      position: 4,
    },
    name: {
      common: "Wild Amla",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R2-5",
    coordinates: {
      x: 561,
      y: 520,
    },
    photos: ["R2-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R2",
      position: 5,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R2-6",
    coordinates: {
      x: 610,
      y: 560,
    },
    photos: ["R2-6_20260826.webp", "R2-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R2",
      position: 6,
    },
    name: {
      common: "Soap Nut",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R2-7",
    coordinates: {
      x: 650,
      y: 608,
    },
    photos: ["R2-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R2",
      position: 7,
    },
    name: {
      common: "Wood Apple",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R2-8",
    coordinates: {
      x: 694,
      y: 659,
    },
    photos: ["R2-8_20260826.webp", "R2-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R2",
      position: 8,
    },
    name: {
      common: "Unknown",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-1",
    coordinates: {
      x: 363,
      y: 386,
    },
    photos: ["R3-1_20260826.webp", "R3-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 1,
    },
    name: {
      common: "Mango",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-2",
    coordinates: {
      x: 420,
      y: 392,
    },
    photos: ["R3-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 2,
    },
    name: {
      common: "Mango Mallika",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-3",
    coordinates: {
      x: 475,
      y: 402,
    },
    photos: ["R3-3_20260826.webp", "R3-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 3,
    },
    name: {
      common: "Ramphal",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-4",
    coordinates: {
      x: 531,
      y: 410,
    },
    photos: ["R3-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 4,
    },
    name: {
      common: "Justicia beddomei",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-5",
    coordinates: {
      x: 589,
      y: 443,
    },
    photos: ["R3-5_20260924.webp", "R3-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 5,
    },
    name: {
      common: "Rose Apple",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-6",
    coordinates: {
      x: 634,
      y: 479,
    },
    photos: ["R3-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 6,
    },
    name: {
      common: "Cinnamon",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-7",
    coordinates: {
      x: 681,
      y: 524,
    },
    photos: ["R3-7_20260826.webp", "R3-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 7,
    },
    name: {
      common: "Teak",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-8",
    coordinates: {
      x: 723,
      y: 574,
    },
    photos: ["R3-8_20260826.webp", "R3-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 8,
    },
    name: {
      common: "Lipstick Plant",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-9",
    coordinates: {
      x: 758,
      y: 623,
    },
    photos: ["R3-9_20260826.webp", "R3-9_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 9,
    },
    name: {
      common: "Spanish Cherry",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R3-10",
    coordinates: {
      x: 783,
      y: 686,
    },
    photos: ["R3-10_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R3",
      position: 10,
    },
    name: {
      common: "Kadam",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-1",
    coordinates: {
      x: 380,
      y: 321,
    },
    photos: ["R4-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 1,
    },
    name: {
      common: "Sapota",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-2",
    coordinates: {
      x: 442,
      y: 315,
    },
    photos: [],
    status: STATUS.EMPTY,
    location: {
      section: "R4",
      position: 2,
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-3",
    coordinates: {
      x: 496,
      y: 322,
    },
    photos: ["R4-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 3,
    },
    name: {
      common: "Soap Nut",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-4",
    coordinates: {
      x: 549,
      y: 346,
    },
    photos: [],
    status: STATUS.EMPTY,
    location: {
      section: "R4",
      position: 4,
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-5",
    coordinates: {
      x: 599,
      y: 368,
    },
    photos: ["R4-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 5,
    },
    name: {
      common: "Drum Stick",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-6",
    coordinates: {
      x: 653,
      y: 398,
    },
    photos: ["R4-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 6,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-7",
    coordinates: {
      x: 704,
      y: 426,
    },
    photos: ["R4-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 7,
    },
    name: {
      common: "Unknown",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-8",
    coordinates: {
      x: 755,
      y: 462,
    },
    photos: ["R4-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 8,
    },
    name: {
      common: "Wild Pomegranate",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-9",
    coordinates: {
      x: 791,
      y: 525,
    },
    photos: ["R4-9_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 9,
    },
    name: {
      common: "Mango Badami",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-10",
    coordinates: {
      x: 822,
      y: 570,
    },
    photos: ["R4-10_20260826.webp", "R4-10_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 10,
    },
    name: {
      common: "Pterospermum suberifolium",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-11",
    coordinates: {
      x: 851,
      y: 626,
    },
    photos: [
      "R4-11_20260826.webp",
      "R4-11_20260924.webp",
      "R4-11_20261123.webp",
    ],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 11,
    },
    name: {
      common: "Bottle Brush",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R4-12",
    coordinates: {
      x: 872,
      y: 682,
    },
    photos: ["R4-12_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R4",
      position: 12,
    },
    name: {
      common: "Sisham",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-1",
    coordinates: {
      x: 394,
      y: 250,
    },
    photos: ["R5-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 1,
    },
    name: {
      common: "Pink Shower",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-2",
    coordinates: {
      x: 457,
      y: 251,
    },
    photos: ["R5-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 2,
    },
    name: {
      common: "Bilva Patra",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-3",
    coordinates: {
      x: 513,
      y: 260,
    },
    photos: ["R5-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 3,
    },
    name: {
      common: "Teak",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-4",
    coordinates: {
      x: 566,
      y: 273,
    },
    photos: [],
    status: STATUS.EMPTY,
    location: {
      section: "R5",
      position: 4,
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-5",
    coordinates: {
      x: 623,
      y: 290,
    },
    photos: ["R5-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 5,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-6",
    coordinates: {
      x: 677,
      y: 313,
    },
    photos: [],
    status: STATUS.EMPTY,
    location: {
      section: "R5",
      position: 6,
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-7",
    coordinates: {
      x: 727,
      y: 350,
    },
    photos: ["R5-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 7,
    },
    name: {
      common: "Pterospermum suberifolium",
      scientific: "",
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-8",
    coordinates: {
      x: 776,
      y: 392,
    },
    photos: ["R5-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 8,
    },
    name: {
      common: "Spanish Cherry",
      scientific: "",
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-9",
    coordinates: {
      x: 822,
      y: 427,
    },
    photos: ["R5-9_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 9,
    },
    name: {
      common: "Bilva Patra",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-10",
    coordinates: {
      x: 853,
      y: 486,
    },
    photos: ["R5-10_20260924.webp", "R5-10_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 10,
    },
    name: {
      common: "Water Apple",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-11",
    coordinates: {
      x: 888,
      y: 547,
    },
    photos: ["R5-11_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 11,
    },
    name: {
      common: "Mango Alphanso",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-12",
    coordinates: {
      x: 913,
      y: 609,
    },
    photos: ["R5-12_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 12,
    },
    name: {
      common: "Sandal Wood",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-13",
    coordinates: {
      x: 944,
      y: 675,
    },
    photos: ["R5-13_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 13,
    },
    name: {
      common: "Litchi",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R5-14",
    coordinates: {
      x: 959,
      y: 749,
    },
    photos: ["R5-14_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R5",
      position: 14,
    },
    name: {
      common: "Mango Banganapalli",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-1",
    coordinates: {
      x: 414,
      y: 174,
    },
    photos: ["R6-1_20260826.webp", "R6-1_20260924.webp", "R6-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 1,
    },
    name: {
      common: "Cannonball",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-2",
    coordinates: {
      x: 469,
      y: 179,
    },
    photos: ["R6-2_20261123.webp"],
    status: STATUS.WEAK,
    location: {
      section: "R6",
      position: 2,
    },
    name: {
      common: "Golden Shower",
      scientific: "",
    },
    remark: {
      title: "Action Required",
      titleColor: "#ff0000",
      text: "This plant is suffering, take an immediate look",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-3",
    coordinates: {
      x: 525,
      y: 190,
    },
    photos: ["R6-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 3,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-4",
    coordinates: {
      x: 588,
      y: 202,
    },
    photos: ["R6-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 4,
    },
    name: {
      common: "Wild Pomegranate",
      scientific: "",
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-5",
    coordinates: {
      x: 640,
      y: 220,
    },
    photos: [],
    status: STATUS.EMPTY,
    location: {
      section: "R6",
      position: 5,
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-6",
    coordinates: {
      x: 690,
      y: 235,
    },
    photos: ["R6-6_20260826.webp", "R6-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 6,
    },
    name: {
      common: "Guava",
      scientific: "",
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-7",
    coordinates: {
      x: 745,
      y: 267,
    },
    photos: ["R6-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 7,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-8",
    coordinates: {
      x: 795,
      y: 307,
    },
    photos: [],
    status: STATUS.EMPTY,
    location: {
      section: "R6",
      position: 8,
    },
    overrides: {
      stroke: "#ff0000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-9",
    coordinates: {
      x: 843,
      y: 346,
    },
    photos: ["R6-9_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 9,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-10",
    coordinates: {
      x: 890,
      y: 402,
    },
    photos: ["R6-10_20260924.webp", "R6-10_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 10,
    },
    name: {
      common: "Citrus Lemon",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-11",
    coordinates: {
      x: 930,
      y: 456,
    },
    photos: ["R6-11_20260826.webp", "R6-11_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 11,
    },
    name: {
      common: "Wild Amla",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-12",
    coordinates: {
      x: 955,
      y: 514,
    },
    photos: ["R6-12_20260924.webp", "R6-12_20261123.webp"],
    status: STATUS.WEAK,
    location: {
      section: "R6",
      position: 12,
    },
    name: {
      common: "Apple Ber",
      scientific: "",
    },
    remark: {
      title: "Action Required",
      titleColor: "#ff0000",
      text: "This plant is suffering, take an immediate look",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-13",
    coordinates: {
      x: 976,
      y: 574,
    },
    photos: ["R6-13_20260826.webp", "R6-13_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 13,
    },
    name: {
      common: "Pterospermum suberifolium",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-14",
    coordinates: {
      x: 997,
      y: 636,
    },
    photos: [
      "R6-14_20260826.webp",
      "R6-14_20260924.webp",
      "R6-14_20261123.webp",
    ],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 14,
    },
    name: {
      common: "Cannonball",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-15",
    coordinates: {
      x: 1018,
      y: 697,
    },
    photos: ["R6-15_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 15,
    },
    name: {
      common: "Lipstick Plant",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R6-16",
    coordinates: {
      x: 1038,
      y: 774,
    },
    photos: ["R6-16_20260924.webp", "R6-16_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R6",
      position: 16,
    },
    name: {
      common: "Pomelo",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-1",
    coordinates: {
      x: 428,
      y: 107,
    },
    photos: ["R7-1_20260826.webp", "R7-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 1,
    },
    name: {
      common: "Sampige",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-2",
    coordinates: {
      x: 480,
      y: 118,
    },
    photos: ["R7-2_20260826.webp", "R7-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 2,
    },
    name: {
      common: "Mango",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-3",
    coordinates: {
      x: 543,
      y: 126,
    },
    photos: ["R7-3_20260826.webp", "R7-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 3,
    },
    name: {
      common: "Bilva Patra",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-4",
    coordinates: {
      x: 600,
      y: 134,
    },
    photos: ["R7-4_20260826.webp", "R7-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 4,
    },
    name: {
      common: "Wood Apple",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-5",
    coordinates: {
      x: 658,
      y: 158,
    },
    photos: ["R7-5_20260826.webp", "R7-5_20260924.webp", "R7-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 5,
    },
    name: {
      common: "Mulberry",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-6",
    coordinates: {
      x: 714,
      y: 181,
    },
    photos: ["R7-6_20260826.webp", "R7-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 6,
    },
    name: {
      common: "Sandal Wood",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-7",
    coordinates: {
      x: 774,
      y: 209,
    },
    photos: ["R7-7_20260826.webp", "R7-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 7,
    },
    name: {
      common: "Mango Raspuri",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-8",
    coordinates: {
      x: 820,
      y: 240,
    },
    photos: ["R7-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 8,
    },
    name: {
      common: "Red Sandal Wood",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-9",
    coordinates: {
      x: 863,
      y: 274,
    },
    photos: ["R7-9_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 9,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-10",
    coordinates: {
      x: 901,
      y: 315,
    },
    photos: ["R7-10_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 10,
    },
    name: {
      common: "Custard Apple",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-11",
    coordinates: {
      x: 941,
      y: 365,
    },
    photos: ["R7-11_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 11,
    },
    name: {
      common: "Spanish Cherry",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-12",
    coordinates: {
      x: 976,
      y: 414,
    },
    photos: ["R7-12_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 12,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-13",
    coordinates: {
      x: 1009,
      y: 464,
    },
    photos: ["R7-13_20260826.webp", "R7-13_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 13,
    },
    name: {
      common: "Cluster Fig",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-14",
    coordinates: {
      x: 1062,
      y: 590,
    },
    photos: ["R7-14_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 14,
    },
    name: {
      common: "Spanish Cherry",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-15",
    coordinates: {
      x: 1035,
      y: 525,
    },
    photos: ["R7-15_20260924.webp", "R7-15_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 15,
    },
    name: {
      common: "Night Jasmine",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-16",
    coordinates: {
      x: 1085,
      y: 659,
    },
    photos: ["R7-16_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 16,
    },
    name: {
      common: "Mango Badami",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-17",
    coordinates: {
      x: 1106,
      y: 719,
    },
    photos: ["R7-17_20260826.webp", "R7-17_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 17,
    },
    name: {
      common: "Unknown",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-18",
    coordinates: {
      x: 1126,
      y: 777,
    },
    photos: ["R7-18_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 18,
    },
    name: {
      common: "Cashew",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R7-19",
    coordinates: {
      x: 1135,
      y: 830,
    },
    photos: ["R7-19_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R7",
      position: 19,
    },
    name: {
      common: "Rubber",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-1",
    coordinates: {
      x: 955,
      y: 283,
    },
    photos: ["R8-1_20260826.webp", "R8-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 1,
    },
    name: {
      common: "Sisham",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-2",
    coordinates: {
      x: 995,
      y: 315,
    },
    photos: [],
    status: STATUS.EMPTY,
    location: {
      section: "R8",
      position: 2,
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-3",
    coordinates: {
      x: 1029,
      y: 366,
    },
    photos: ["R8-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 3,
    },
    name: {
      common: "Soap Nut",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-4",
    coordinates: {
      x: 1063,
      y: 402,
    },
    photos: ["R8-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 4,
    },
    name: {
      common: "Bay Leaves",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-5",
    coordinates: {
      x: 1089,
      y: 460,
    },
    photos: ["R8-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 5,
    },
    name: {
      common: "Ramphal",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-6",
    coordinates: {
      x: 1111,
      y: 510,
    },
    photos: ["R8-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 6,
    },
    name: {
      common: "Lipstick Plant",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-7",
    coordinates: {
      x: 1134,
      y: 562,
    },
    photos: ["R8-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 7,
    },
    name: {
      common: "Mango Alphanso",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-8",
    coordinates: {
      x: 1155,
      y: 609,
    },
    photos: ["R8-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 8,
    },
    name: {
      common: "Wild",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-9",
    coordinates: {
      x: 1172,
      y: 665,
    },
    photos: ["R8-9_20260924.webp", "R8-9_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 9,
    },
    name: {
      common: "Pomelo",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-10",
    coordinates: {
      x: 1190,
      y: 728,
    },
    photos: ["R8-10_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 10,
    },
    name: {
      common: "Sandal Wood",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-11",
    coordinates: {
      x: 1205,
      y: 787,
    },
    photos: ["R8-11_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 11,
    },
    name: {
      common: "Star Fruit",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-12",
    coordinates: {
      x: 1218,
      y: 834,
    },
    photos: ["R8-12_20260826.webp", "R8-12_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 12,
    },
    name: {
      common: "Black Currant",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R8-13",
    coordinates: {
      x: 1225,
      y: 877,
    },
    photos: ["R8-13_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R8",
      position: 13,
    },
    name: {
      common: "Mahaneem",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-1",
    coordinates: {
      x: 1071,
      y: 316,
    },
    photos: ["R9-1_20260826.webp", "R9-1_20260924.webp", "R9-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 1,
    },
    name: {
      common: "Mahua",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-2",
    coordinates: {
      x: 1106,
      y: 362,
    },
    photos: ["R9-2_20260826.webp", "R9-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 2,
    },
    name: {
      common: "Sandal Wood",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-3",
    coordinates: {
      x: 1137,
      y: 414,
    },
    photos: ["R9-3_20260826.webp", "R9-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 3,
    },
    name: {
      common: "Strawberry Guava",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-4",
    coordinates: {
      x: 1162,
      y: 474,
    },
    photos: ["R9-4_20261123.webp"],
    status: STATUS.WEAK,
    location: {
      section: "R9",
      position: 4,
    },
    name: {
      common: "Mahua",
      scientific: "",
    },
    remark: {
      title: "Action Required",
      titleColor: "#ff0000",
      text: "This plant is drying, take an immediate look",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-5",
    coordinates: {
      x: 1190,
      y: 531,
    },
    photos: ["R9-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 5,
    },
    name: {
      common: "Mango Totapuri",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-6",
    coordinates: {
      x: 1216,
      y: 583,
    },
    photos: ["R9-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 6,
    },
    name: {
      common: "Custard Apple",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-7",
    coordinates: {
      x: 1237,
      y: 638,
    },
    photos: ["R9-7_20260924.webp", "R9-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 7,
    },
    name: {
      common: "Water Apple",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-8",
    coordinates: {
      x: 1259,
      y: 689,
    },
    photos: ["R9-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 8,
    },
    name: {
      common: "Phalsa",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-9",
    coordinates: {
      x: 1274,
      y: 749,
    },
    photos: ["R9-9_20260826.webp", "R9-9_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 9,
    },
    name: {
      common: "Unknown",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-10",
    coordinates: {
      x: 1289,
      y: 801,
    },
    photos: ["R9-10_20260826.webp", "R9-10_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 10,
    },
    name: {
      common: "Teak",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-11",
    coordinates: {
      x: 1297,
      y: 848,
    },
    photos: ["R9-11_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 11,
    },
    name: {
      common: "Sultan Chanpa",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R9-12",
    coordinates: {
      x: 1307,
      y: 901,
    },
    photos: ["R9-12_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R9",
      position: 12,
    },
    name: {
      common: "Guava",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-1",
    coordinates: {
      x: 1163,
      y: 348,
    },
    photos: ["R10-1_20260826.webp", "R10-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 1,
    },
    name: {
      common: "Star Fruit",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-2",
    coordinates: {
      x: 1188,
      y: 395,
    },
    photos: [
      "R10-2_20260826.webp",
      "R10-2_20260924.webp",
      "R10-2_20261123.webp",
    ],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 2,
    },
    name: {
      common: "Coconut",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-3",
    coordinates: {
      x: 1218,
      y: 443,
    },
    photos: ["R10-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 3,
    },
    name: {
      common: "Cashew",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-4",
    coordinates: {
      x: 1243,
      y: 483,
    },
    photos: ["R10-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 4,
    },
    name: {
      common: "Elephant Fig",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-5",
    coordinates: {
      x: 1268,
      y: 546,
    },
    photos: ["R10-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 5,
    },
    name: {
      common: "Mango",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-6",
    coordinates: {
      x: 1296,
      y: 603,
    },
    photos: ["R10-6_20260924.webp", "R10-6_20261123.webp"],
    status: STATUS.WEAK,
    location: {
      section: "R10",
      position: 6,
    },
    name: {
      common: "Apple Ber",
      scientific: "",
    },
    remark: {
      title: "Action Required",
      titleColor: "#ff0000",
      text: "This plant is suffering, take an immediate look",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-7",
    coordinates: {
      x: 1317,
      y: 670,
    },
    photos: ["R10-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 7,
    },
    name: {
      common: "Mango Raspuri",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-8",
    coordinates: {
      x: 1333,
      y: 716,
    },
    photos: ["R10-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 8,
    },
    name: {
      common: "Sisham",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-9",
    coordinates: {
      x: 1346,
      y: 767,
    },
    photos: ["R10-9_20260924.webp", "R10-9_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 9,
    },
    name: {
      common: "Rose Apple",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R10-10",
    coordinates: {
      x: 1361,
      y: 823,
    },
    photos: ["R10-10_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R10",
      position: 10,
    },
    name: {
      common: "Date Palm",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R11-1",
    coordinates: {
      x: 1245,
      y: 385,
    },
    photos: ["R11-1_20260826.webp", "R11-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R11",
      position: 1,
    },
    name: {
      common: "Red Sandal Wood",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R11-2",
    coordinates: {
      x: 1279,
      y: 439,
    },
    photos: [
      "R11-2_20260826.webp",
      "R11-2_20260924.webp",
      "R11-2_20261123.webp",
    ],
    status: STATUS.HEALTHY,
    location: {
      section: "R11",
      position: 2,
    },
    name: {
      common: "Coconut",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R11-3",
    coordinates: {
      x: 1311,
      y: 502,
    },
    photos: ["R11-3_20260826.webp", "R11-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R11",
      position: 3,
    },
    name: {
      common: "Mango Banganapalli",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R11-4",
    coordinates: {
      x: 1336,
      y: 566,
    },
    photos: ["R11-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R11",
      position: 4,
    },
    name: {
      common: "Star Gooseberry",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R11-5",
    coordinates: {
      x: 1362,
      y: 622,
    },
    photos: ["R11-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R11",
      position: 5,
    },
    name: {
      common: "Soap Nut",
      scientific: "",
    },
    overrides: {
      fill: "#ffb000",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R11-6",
    coordinates: {
      x: 1380,
      y: 670,
    },
    photos: ["R11-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R11",
      position: 6,
    },
    name: {
      common: "Strawberry Guava",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R12-1",
    coordinates: {
      x: 1331,
      y: 419,
    },
    photos: ["R12-1_20260826.webp", "R12-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R12",
      position: 1,
    },
    name: {
      common: "Coconut",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R12-2",
    coordinates: {
      x: 1365,
      y: 473,
    },
    photos: ["R12-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R12",
      position: 2,
    },
    name: {
      common: "Camphor Laurel",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R12-3",
    coordinates: {
      x: 1394,
      y: 535,
    },
    photos: ["R12-3_20260924.webp", "R12-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R12",
      position: 3,
    },
    name: {
      common: "Coconut",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "R13-1",
    coordinates: {
      x: 1425,
      y: 456,
    },
    photos: ["R13-1_20260826.webp", "R13-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "R13",
      position: 1,
    },
    name: {
      common: "Mango Mallika",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD1-1",
    coordinates: {
      x: 1361,
      y: 910,
    },
    photos: ["WILD1-1_20260826.webp", "WILD1-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD1",
      position: 1,
    },
    name: {
      common: "Red Sandal Wood",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD1-2",
    coordinates: {
      x: 1388,
      y: 833,
    },
    photos: ["WILD1-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD1",
      position: 2,
    },
    name: {
      common: "Buddha Bamboo",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD1-3",
    coordinates: {
      x: 1409,
      y: 765,
    },
    photos: ["WILD1-3_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD1",
      position: 3,
    },
    name: {
      common: "Pink Tabebuia",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD1-4",
    coordinates: {
      x: 1428,
      y: 696,
    },
    photos: ["WILD1-4_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD1",
      position: 4,
    },
    name: {
      common: "Red Sandal Wood",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD1-5",
    coordinates: {
      x: 1443,
      y: 626,
    },
    photos: ["WILD1-5_20260826.webp", "WILD1-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD1",
      position: 5,
    },
    name: {
      common: "Unknown",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD1-6",
    coordinates: {
      x: 1462,
      y: 562,
    },
    photos: [],
    status: STATUS.EMPTY,
    location: {
      section: "WILD1",
      position: 6,
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD1-7",
    coordinates: {
      x: 1482,
      y: 510,
    },
    photos: ["WILD1-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD1",
      position: 7,
    },
    name: {
      common: "Sisham",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD1-8",
    coordinates: {
      x: 1499,
      y: 456,
    },
    photos: ["WILD1-8_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD1",
      position: 8,
    },
    name: {
      common: "Silver Oak",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD2-1",
    coordinates: {
      x: 1450,
      y: 930,
    },
    photos: ["WILD2-1_20260826.webp", "WILD2-1_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD2",
      position: 1,
    },
    name: {
      common: "Drooping Ashoka",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD2-2",
    coordinates: {
      x: 1478,
      y: 865,
    },
    photos: ["WILD2-2_20260826.webp", "WILD2-2_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD2",
      position: 2,
    },
    name: {
      common: "Jamun",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD2-3",
    coordinates: {
      x: 1505,
      y: 792,
    },
    photos: ["WILD2-3_20260826.webp", "WILD2-3_20261123.webp"],
    status: STATUS.WEAK,
    location: {
      section: "WILD2",
      position: 3,
    },
    name: {
      common: "Honge",
      scientific: "",
    },
    remark: {
      title: "Action Required",
      titleColor: "#ff0000",
      text: "Surrounding needs to be cleaned or else the plant will suffocate to death",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD2-4",
    coordinates: {
      x: 1532,
      y: 720,
    },
    photos: ["WILD2-4_20260826.webp", "WILD2-4_20261123.webp"],
    status: STATUS.WEAK,
    location: {
      section: "WILD2",
      position: 4,
    },
    name: {
      common: "Mulberry",
      scientific: "",
    },
    remark: {
      title: "Action Required",
      titleColor: "#ff0000",
      text: "Surrounding needs to be cleaned or else the plant will suffocate to death",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD2-5",
    coordinates: {
      x: 1558,
      y: 650,
    },
    photos: ["WILD2-5_20260826.webp", "WILD2-5_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD2",
      position: 5,
    },
    name: {
      common: "Arjuna",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD2-6",
    coordinates: {
      x: 1588,
      y: 578,
    },
    photos: ["WILD2-6_20260826.webp", "WILD2-6_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD2",
      position: 6,
    },
    name: {
      common: "Teak",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
  {
    id: "WILD2-7",
    coordinates: {
      x: 1618,
      y: 508,
    },
    photos: ["WILD2-7_20260826.webp", "WILD2-7_20261123.webp"],
    status: STATUS.HEALTHY,
    location: {
      section: "WILD2",
      position: 7,
    },
    name: {
      common: "Mahgony",
      scientific: "",
    },
    plantationDate: "",
    observation: {},
  },
];
