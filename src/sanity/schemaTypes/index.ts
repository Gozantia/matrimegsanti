import { type SchemaTypeDefinition } from "sanity";
import { localeString, localeText } from "./localeTypes";
import { siteSettings } from "./siteSettings";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [localeString, localeText, siteSettings],
};
