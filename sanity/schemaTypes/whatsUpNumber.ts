import { defineType, defineField } from "sanity";

export default defineType({
  name: "settings",
  title: "Settings",
  type: "document",
  fields: [
    defineField({
      name: "whatsappText",
      title: "WhatsApp Text",
      type: "string",
      description: "Enter a text for the buttons",
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number",
      type: "string",
      description:
        'Enter a phone number with a country code without the "+" (for example, 1234567890)',
    }),
    defineField({
      name: "whatsappLogo",
      title: "Whatsapp Logo",
      type: "image",
      options: { hotspot: true },
    }),
  ],
});
