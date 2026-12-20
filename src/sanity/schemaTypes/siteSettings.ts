import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configuración del Sitio",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título del sitio",
      type: "localeString",
    }),
    defineField({
      name: "weddingDate",
      title: "Fecha de la boda",
      type: "datetime",
    }),
    defineField({
      name: "rsvpDeadline",
      title: "Fecha límite de RSVP",
      type: "localeString",
    }),
  ],
});
