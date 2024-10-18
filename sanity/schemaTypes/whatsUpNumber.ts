import { defineType, defineField } from "sanity";

export default defineType({
  name: "settings",
  title: "Settings",
  type: "document",
  fields: [
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number",
      type: "string",
      description:
        'Enter a phone number with a country code without the "+" (for example, 1234567890)',
    }),
  ],
});
