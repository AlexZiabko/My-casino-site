/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import React from "react";

import style from "./loader.module.scss";

const Loader = () => {
  return (
    <div className={style.loader_background}>
      <div className={style.loader}></div>
    </div>
  );
};

export default Loader;
