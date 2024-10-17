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
import { GameTypes } from "@/app/constants";

type Game = {
  _id: number;
  name: string;
  image: SanityImageSource; // Замените 'any' на более точный тип изображения
  url: string;
  type: string;
  color: string;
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

  const groupedGames = groupBy(games, "type");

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
        <h2 className={styles.gameListHeadText}>Our casino games </h2>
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
      <div className={styles.gameListBody}>
        <div className={styles.category}>
          {groupedGames[GameTypes.Crash_games]?.map(
            (game: Game, index: number) => (
              <div className={styles.game} key={game.name}>
                {index === 0 && <h2>{game.type}</h2>}
                <GameCard key={game.name} {...game} />{" "}
              </div>
            )
          )}
          {groupedGames[GameTypes.Sport_Games]?.map(
            (game: Game, index: number) => (
              <div className={styles.game} key={game.name}>
                {index === 0 && <h2>{game.type}</h2>}
                <GameCard key={game.name} {...game} />{" "}
              </div>
            )
          )}
          {games.length === 0 && (
            <>
              <div className={styles.game} key="sKeleton0">
                <div className={styles.skeleton}></div>
              </div>
              <div className={styles.game} key="sKeleton1">
                <div className={styles.skeleton}></div>
              </div>
            </>
          )}

          {(groupedGames[GameTypes.Crash_games]?.length +
            groupedGames[GameTypes.Sport_Games]?.length) %
            3 !==
            0 && (
            <div className={styles.game} key="more1">
              <div className={styles.gameCardMore}>More coming soon...</div>
            </div>
          )}
        </div>

        <div className={styles.category}>
          {groupedGames[GameTypes.Card_games]?.map(
            (game: Game, index: number) => (
              <div className={styles.game} key={game.name}>
                {index === 0 && <h2>{game.type}</h2>}
                <GameCard key={game.name} {...game} />{" "}
              </div>
            )
          )}
          {games.length === 0 && (
            <>
              <div className={styles.game} key="sKeleton2">
                <div className={styles.skeleton}></div>
              </div>
              <div className={styles.game} key="sKeleton3">
                <div className={styles.skeleton}></div>
              </div>
            </>
          )}
          {groupedGames[GameTypes.Card_games]?.length % 3 !== 0 && (
            <div className={styles.game} key="more2">
              <div className={styles.gameCardMore}>More coming soon...</div>
            </div>
          )}
        </div>
        <div className={styles.category}>
          {groupedGames[GameTypes.Table_games]?.map(
            (game: Game, index: number) => (
              <div className={styles.game} key={game.name}>
                {index === 0 && <h2>{game.type}</h2>}
                <GameCard key={game.name} {...game} />{" "}
              </div>
            )
          )}
          {games.length === 0 && (
            <>
              <div className={styles.game} key="sKeleton4">
                <div className={styles.skeleton}></div>
              </div>
              <div className={styles.game} key="sKeleton5">
                <div className={styles.skeleton}></div>
              </div>
            </>
          )}
          {groupedGames[GameTypes.Table_games]?.length % 3 !== 0 && (
            <div className={styles.game} key="more3">
              <div className={styles.gameCardMore}>More coming soon...</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameList;
