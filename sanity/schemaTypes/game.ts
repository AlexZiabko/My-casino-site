/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import { defineField, defineType } from "sanity";
import ColorSelect from "../../app/componets/colorSelect/ColorSelect"; // путь к вашему компоненту ColorSelect

const colors = [
  { title: "Red", value: "--color-red", colorCode: "#ff3b30" },
  { title: "Orange", value: "--color-orange", colorCode: "#ff9500" },
  { title: "Yellow", value: "--color-yellow", colorCode: "#fc0" },
  { title: "Green", value: "--color-green", colorCode: "#34c759" },
  { title: "Mint", value: "--color-mint", colorCode: "#00c7be" },
  { title: "Teal", value: "--color-teal", colorCode: "#30b0c7" },
  { title: "Cyan", value: "--color-cyan", colorCode: "#32ade6" },
  { title: "Blue", value: "--color-blue", colorCode: "#007aff" },
  { title: "Indigo", value: "--color-indigo", colorCode: "#5856d6" },
  { title: "Purple", value: "--color-purple", colorCode: "#af52de" },
  { title: "Pink", value: "--color-pink", colorCode: "#ff2d55" },
];

export default defineType({
  name: "game",
  title: "Game",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "game_id",
      title: "Game Id",
      type: "number",
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Crash_games", value: "crash games" },
          { title: "Sport_Games", value: "sport games" },
          { title: "Card_games", value: "card games" },
          { title: "Table_games", value: "table games" },
        ],
        layout: "dropdown",
      },
    }),
    defineField({
      name: "color",
      title: "Color",
      type: "string",
      components: {
        input: ColorSelect,
      },
      options: {
        list: colors.map((color) => ({
          title: color.title,
          value: color.value,
          colorCode: color.colorCode,
        })),
      },
    }),
  ],
});
