/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */

import packageJson from "../package.json";

export default function Caching() {
  const version = localStorage.getItem("version");

  window.caches.open("current Cache");
  if (version !== packageJson.version) {
    if ("caches" in window) {
      caches.keys().then((names) => {
        names.forEach(async (name) => {
          await caches.delete(name);
        });
      });

      // Makes sure the page reloads. Changes are only visible after you refresh.
      // window.location.href = window.location.href.replace(/#.*$/, "");
    }

    localStorage.clear();
    localStorage.setItem("version", packageJson.version);
  }
}
