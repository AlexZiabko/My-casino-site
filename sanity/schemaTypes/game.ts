/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import { GameTypes } from "@/app/constants";
import { defineField, defineType } from "sanity";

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
      name: "url",
      title: "URL",
      type: "url",
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Crash_games", value: GameTypes.Crash_games },
          { title: "Sport_Games", value: GameTypes.Sport_Games },
          { title: "Card_games", value: GameTypes.Card_games },
          { title: "Table_games", value: GameTypes.Table_games },
        ],
        layout: "dropdown", // можно заменить на 'radio', если нужно радио-кнопки
      },
    }),
  ],
});
