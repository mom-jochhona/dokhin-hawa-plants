import { PIT_STATUSES, PLANT_TYPES, PLANT_PURPOSES } from "./enums.js";

export const STATUS = PIT_STATUSES;

export const STATUS_STYLES = {
  [STATUS.HEALTHY]: { fill: "#32b900", stroke: "#17212b" },
  [STATUS.WEAK]: { fill: "#ff0000", stroke: "#17212b" },
  [STATUS.EMPTY]: { fill: "#ffffff", stroke: "#17212b" },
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
    status: {
      type: "enum",
      required: true,
      values: Object.values(PIT_STATUSES),
    },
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
      requiredWhen: { field: "status", notEquals: PIT_STATUSES.EMPTY },
      forbiddenWhen: { field: "status", equals: PIT_STATUSES.EMPTY },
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
    type: {
      type: "enum",
      required: true,
      values: Object.values(PLANT_TYPES),
    },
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
    [PIT_STATUSES.EMPTY]: 10,
    [PIT_STATUSES.WEAK]: 1,
  },
};
