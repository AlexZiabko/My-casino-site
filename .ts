/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
interface SanityImageSource {
  _type: string;
  asset: {
    _ref: string;
    _type: string;
  };
}

interface blockContent {
  name: "blockContent";
  title: "Block Content";
  type: "array";
  of: [
    {
      type: "block";
      title: "Block";
      // You can customize which styles are available in the CMS
      styles: [
        { title: "Normal"; value: "normal" },
        { title: "Heading 1"; value: "h1" },
        { title: "Heading 2"; value: "h2" },
        { title: "Heading 3"; value: "h3" },
        { title: "Quote"; value: "blockquote" },
      ];
      lists: [{ title: "Bullet"; value: "bullet" }];
    },
    {
      type: "image";
      options: { hotspot: true };
    },
  ];
}
