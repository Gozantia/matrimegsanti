import { defineType } from "sanity";

export const localeString = defineType({
  name: "localeString",
  title: "Localized String",
  type: "object",
  fields: [
    { name: "es", title: "Español", type: "string" },
    { name: "en", title: "English", type: "string" },
  ],
});

export const localeText = defineType({
  name: "localeText",
  title: "Localized Text",
  type: "object",
  fields: [
    { name: "es", title: "Español", type: "text", rows: 4 },
    { name: "en", title: "English", type: "text", rows: 4 },
  ],
});
