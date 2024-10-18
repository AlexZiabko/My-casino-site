/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import React from "react";
import styles from "./buttonWhatsApp.module.scss";

type Props = {
  invert?: boolean;
  onClick: () => void;
};

export default function ButtonNotification(props: Props) {
  return (
    <button
      onClick={props.onClick}
      className={
        props.invert
          ? `${styles.buttonWhatsApp + " " + styles.invert}`
          : styles.buttonWhatsApp
      }
    >
      <div className={styles.animationText}>
        <div className={styles.bntText}>Yes, I&apos;m 18 years or older</div>
        <div className={styles.bntText2}>Yes, I&apos;m 18 years or older</div>
      </div>
    </button>
  );
}
