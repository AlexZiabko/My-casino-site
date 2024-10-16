/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import Image from "next/image";
import { urlFor } from "../../../sanity/lib/client";
import styles from "./features.module.scss";
import Triangle from "../../assets/triangleIconGreen.svg";
import Circle from "../../assets/circleIcon.svg";
import { useEffect, useState } from "react";
import client from "@/sanity/lib/client";

type Feature = {
  _id: number;
  title: string;
  text: string;
  image: SanityImageSource;
  number: number;
};

const Features = () => {
  const [features, setFeatures] = useState<Feature[]>([]);

  useEffect(() => {
    const fetchGames = async () => {
      const gamesData = await client.fetch(
        `*[_type == "feature"] | order(number asc)`
      );
      setFeatures(gamesData);
    };

    fetchGames();
  }, []);

  console.log(features);

  return (
    <div className={styles.featuresWrapper}>
      <div className={styles.featuresHead}>
        <div className={styles.featuresHeadText}>
          Why сhoose us?
          <br />
          Key features that set us apart
        </div>
        <Image
          className={styles.triangle}
          src={Triangle}
          alt="triangle"
          loading="lazy"
        />
        <Image
          className={styles.cross}
          src={Circle}
          alt="Cross"
          loading="lazy"
        />
      </div>
      <div className={styles.featuresBody}>
        {features.map((feature: Feature) => (
          <div
            className={`${styles.feature} ${features.length % 2 === 0 && feature.number % 4 === 0 ? styles.specFeatures : ""}`}
            key={feature._id}
          >
            <div className={styles.title}>
              {feature.title ? feature.title : ""}
            </div>
            <div className={styles.text}>
              {feature.text ? feature.text : ""}
            </div>
            {feature.image && (
              <Image
                className={styles.mainImg}
                src={urlFor(feature.image).url()}
                alt={feature.title}
                loading="lazy"
                width={300}
                height={200}
              />
            )}
          </div>
        ))}
        {features.length === 0 && (
          <>
            <div className={styles.skeleton} key={"skeleton21"}></div>
            <div className={styles.skeleton} key={"skeleton22"}></div>
          </>
        )}
      </div>
    </div>
  );
};

export default Features;
