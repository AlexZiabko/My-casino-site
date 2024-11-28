/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import Image from "next/image";
import { urlFor } from "../../../sanity/lib/client";
import styles from "./gameCard.module.scss";
import ButtonPlayDemo from "../buttons/ButtonPlayDemo";
import { useState } from "react";
import Loader from "../loader/Loader";

type GameCardProps = {
  name: string;
  image: SanityImageSource;
  game_id: number;
  color: string;
  userId: string;
};

const GameCard = ({ name, image, game_id, color, userId }: GameCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoad, setIsLoad] = useState(false);

  const user_id = Number(userId);

  const runGame = async (data: Record<string, unknown>) => {
    try {
      const response = await fetch(
        "https://website-dummy-prod.andarrr.co.uk/api/game/run",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const result = await response.json();

      return result.game_url;
    } catch (error) {
      console.error("Error POST-request:", error);
      return false;
    }
  };

  const isOperaOnIOS = () => {
    const userAgent = navigator.userAgent.toLowerCase();
    console.log(userAgent);
    return (
      /opera/i.test(userAgent) ||
      /opr/i.test(userAgent) ||
      /opios/.test(userAgent)
    );
  };

  const openWindowHandler = async () => {
    if (game_id && user_id && !isLoad) {
      setIsLoad(true);

      if (isOperaOnIOS()) {
        const innerUrl = await runGame({
          game_id: game_id,
          user_id: user_id,
          service_id: 1,
        });

        window.location.href = innerUrl;
      } else {
        const newWindow = window.open("", "_blank");

        if (!newWindow) {
          console.error(
            "Невозможно открыть новое окно. Проверьте настройки браузера."
          );
          setIsLoad(false);
          return;
        }

        const innerUrl = await runGame({
          game_id: game_id,
          user_id: user_id,
          service_id: 1,
        });

        if (innerUrl) {
          newWindow.location.href = innerUrl;
        } else {
          newWindow.close();
        }
      }

      setIsLoad(false);
    }
  };

  return (
    <div
      className={styles.gameCard}
      onClick={openWindowHandler}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {image ? (
        <>
          <Image
            className={styles.mainIng}
            src={urlFor(image).url()}
            alt={name}
            loading="lazy"
            width={200}
            height={200}
          />
          <div
            className={styles.bgColor}
            style={{
              background: `linear-gradient(180deg, rgba(255, 45, 85, 0) 0%, var(${color}) 100%)`,
            }}
          ></div>
          {!isLoad ? (
            <div className={styles.btnWrapper}>
              <ButtonPlayDemo isHovered={isHovered} />
            </div>
          ) : (
            <Loader />
          )}
          <div className={styles.gameName}>{name}</div>
        </>
      ) : (
        ""
      )}
    </div>
  );
};

export default GameCard;
