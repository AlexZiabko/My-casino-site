/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import React, { useEffect, useState } from "react";
import styles from "./buttonWhatsApp.module.scss";
import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";
import client from "@/sanity/lib/client";

type Props = {
  invert?: boolean;
};

export default function ButtonWhatsApp(props: Props) {
  const [whatsappNumber, setWhatsappNumber] = useState<string | null>(null);
  const [whatsappText, setWhatsappText] = useState<string | null>(null);
  const [whatsappLogo, setWhatsappLogo] = useState<string | null>(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "settings"][0]`)
      .then((whatsappSettings) => {
        setWhatsappNumber(whatsappSettings.whatsappNumber);
        setWhatsappText(whatsappSettings.whatsappText);
        setWhatsappLogo(whatsappSettings.whatsappLogo);
      })
      .catch(console.error);
  }, []);

  const openWhatsApp = () => {
    if (whatsappNumber) {
      const whatsappURL = `https://wa.me/${whatsappNumber}`;
      window.open(whatsappURL, "_blank");
    } else {
      alert("The WhatsApp number is unavailable");
    }
  };

  return (
    <button
      onClick={openWhatsApp}
      className={
        props.invert
          ? `${styles.buttonWhatsApp + " " + styles.invert}`
          : styles.buttonWhatsApp
      }
    >
      <div className={styles.imgWrapper}>
        {whatsappLogo ? (
          <Image
            src={urlFor(whatsappLogo).url()}
            alt="logo"
            loading="lazy"
            width={42}
            height={42}
          />
        ) : (
          ""
        )}
      </div>

      <div className={styles.animationText}>
        <div className={styles.bntText}>{whatsappText ? whatsappText : ""}</div>
        <div className={styles.bntText2}>
          {" "}
          {whatsappText ? whatsappText : ""}
        </div>
      </div>
      {!whatsappText && <div className={styles.skeleton}></div>}
    </button>
  );
}
