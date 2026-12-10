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

export const PLANT_TYPES = {
  BIG_TREE: "Big Tree",
  MEDIUM_TREE: "Medium Tree",
  SMALL_TREE: "Small Tree",
  SHRUB: "Shrub",
  HERB: "Herb",
  GROUND_COVER: "Ground Cover",
  CLIMBER: "Climber",
  ROOT_LAYER: "Root Layer",
  TALL_GRASS: "Tall Grass",
  PALM: "Palm",
  UNKNOWN: "Unknown",
};

export const PLANT_PURPOSES = {
  ORNAMENTAL: "Ornamental",
  SACRED: "Sacred",
  FRAGRANT: "Fragrant",
  FRUIT: "Fruit",
  SHADE: "Shade",
  AROMATIC: "Aromatic",
  TIMBER: "Timber",
  BIOMASS: "Biomass",
  KEYSTONE: "Keystone",
  SUSTAINABILITY: "Sustainability",
  DIVERSITY: "Diversity",
  MEDICINAL: "Medicinal",
  APPEARANCE: "Appearance",
  POLES: "Poles",
};

const string = { type: "string" };
const number = { type: "number" };

export const schema = {
  fields: {
    id: { ...string, required: true },
    coordinates: {
      type: "object",
      required: true,
      additionalProperties: false,
      properties: {
        x: { ...number, required: true },
        y: { ...number, required: true },
      },
    },
    photos: { type: "array", required: true, items: string },
    status: { type: "enum", required: true, values: Object.values(STATUS) },
    location: {
      type: "object",
      required: true,
      additionalProperties: false,
      properties: {
        section: { ...string, required: true },
        position: { ...number, required: true, integer: true },
      },
    },
    name: {
      type: "object",
      requiredWhen: { field: "status", notEquals: STATUS.EMPTY },
      forbiddenWhen: { field: "status", equals: STATUS.EMPTY },
      additionalProperties: false,
      properties: {
        common: { ...string, required: true },
        scientific: { ...string, required: true },
      },
    },
    plantationDate: { ...string, required: true, default: "" },
    observation: {
      type: "object",
      required: true,
      default: {},
      values: string,
    },
    type: { type: "enum", required: true, values: Object.values(PLANT_TYPES) },
    purposes: {
      type: "array",
      required: true,
      items: { type: "enum", values: Object.values(PLANT_PURPOSES) },
    },
    remark: {
      type: "object",
      additionalProperties: false,
      properties: {
        title: { ...string, required: true },
        titleColor: { ...string, required: true },
        text: { ...string, required: true },
      },
    },
    overrides: {
      type: "object",
      additionalProperties: false,
      properties: { fill: string, stroke: string },
      allowEmpty: false,
    },
  },
  pitCount: 152,
  statusCounts: {
    [STATUS.EMPTY]: 9,
    [STATUS.WEAK]: 2,
  },
};
