/*
 *   Copyright (c) 2024 2023 Celadon Development LLC
 *   All rights reserved.
 *   Author Aliaksandr Ziabko <aliaksandr.ziabko@celadonsoft.com>
 */
import Image from "next/image";
import GameCard from "../gameCard/GameCard";
import styles from "./gameList.module.scss";
import Triangle from "../../assets/triangleIcon.svg";
import Cross from "../../assets/Xicon.svg";
import { useEffect, useState } from "react";
import client from "@/sanity/lib/client";

type Game = {
  name: string;
  image: SanityImageSource; // Замените 'any' на более точный тип изображения
  url: string;
  type: string;
};

const GameList = () => {
  const [games, setGames] = useState<Game[]>([]);

  function groupBy<T, K extends keyof T>(
    array: T[],
    key: K
  ): Record<string | number | symbol, T[]> {
    return array.reduce(
      (result, currentItem) => {
        const groupKey = currentItem[key];

        if (
          typeof groupKey === "string" ||
          typeof groupKey === "number" ||
          typeof groupKey === "symbol"
        ) {
          if (!result[groupKey]) {
            result[groupKey] = [];
          }
          result[groupKey].push(currentItem);
        }

        return result;
      },
      {} as Record<string | number | symbol, T[]>
    );
  }

  const groupedItems = groupBy(games, "type");

  console.log(groupedItems);

  useEffect(() => {
    const fetchGames = async () => {
      const gamesData = await client.fetch(`*[_type == "game"]`);
      setGames(gamesData);
    };

    fetchGames();
  }, []);

  return (
    <div className={styles.gameListWrapper}>
      <div className={styles.gameListHead}>
        <div className={styles.gameListHeadText}>Our casino games </div>
        <Image
          className={styles.triangle}
          src={Triangle}
          alt="triangle"
          loading="lazy"
        />
        <Image
          className={styles.cross}
          src={Cross}
          alt="Cross"
          loading="lazy"
        />
      </div>
      <div className="game-list">
        {games.map((game) => (
          <GameCard key={game.name} {...game} />
        ))}
      </div>
    </div>
  );
};

export default GameList;
