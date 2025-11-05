import MainHeroImg from "./MainHeroImg.jsx";
import HeroTeam from "./HeroTeam.jsx";
import MainText from "./MainText.jsx";

const Home = () => {
    return (
        <main className="clearfix mb-2">
            <MainHeroImg/>
            <HeroTeam/>
            <MainText/>
        </main>
    );
};

export default Home;