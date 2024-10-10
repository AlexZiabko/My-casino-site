"use client";
import Header from "./componets/header/Header";
import GameList from "./componets/gameList/GameList";
import Footer from "./componets/footer/Footer";

const Home = () => {
  return (
    <>
      <Header />
      <main>
        <GameList />
      </main>
      <Footer />
    </>
  );
};

export default Home;
