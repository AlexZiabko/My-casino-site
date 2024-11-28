/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import styles from "./header.module.scss";
import LogoUrr from "../../assets/logo.png";
import ButtonWhatsApp from "../buttons/ButtonWhatsApp";
import client from "@/sanity/lib/client";
import { useEffect, useState } from "react";
import { urlFor } from "@/sanity/lib/image";
import { TypedObject } from "sanity";

type Header = {
  logo: SanityImageSource;
  title: TypedObject | TypedObject[];
  sub_title: TypedObject | TypedObject[];
};

const Header = () => {
  const [headData, setHeadData] = useState<Header>();

  useEffect(() => {
    const fetchGames = async () => {
      const headData = await client.fetch(`*[_type == "header"]`);
      setHeadData(headData[0]);
    };

    fetchGames();
  }, []);

  return (
    <header className={styles.headerWrapper}>
      <div className={styles.header}>
        {headData?.logo ? (
          <Image
            className={styles.logo}
            src={urlFor(headData.logo).url()}
            alt="logo"
            loading="lazy"
            width={200}
            height={200}
          />
        ) : (
          <Image
            className={styles.logo}
            src={LogoUrr}
            alt="logo"
            loading="lazy"
            width={200}
            height={200}
          />
        )}
        <div className={styles.mainHeaderBlock}>
          <div className={styles.textHeader}>
            {headData?.title ? (
              <PortableText value={headData.title} />
            ) : (
              <h1>
                Your Trusted
                <br />
                Online Casino Games Provider
              </h1>
            )}
            {headData?.sub_title ? (
              <PortableText value={headData.sub_title} />
            ) : (
              <p>
                Powering world-class casinos with cutting-edge games,
                <br />
                unmatched reliability, and seamless player experiences
              </p>
            )}
          </div>
          <ButtonWhatsApp />
        </div>
      </div>
    </header>
  );
};

export default Header;
