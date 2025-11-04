import Header from './components/Header.jsx';
import MainHeroImg from "./components/MainHeroImg.jsx";
import HeroTeam from "./components/HeroTeam.jsx";
import MainText from "./components/MainText.jsx";
import Footer from "./components/Footer.jsx";

function App() {
    return <div className="container-fluid">
        <Header/>
        <main className="clearfix mb-2">
            <MainHeroImg/>
            <HeroTeam/>
            <MainText/>
        </main>
        <Footer/>
    </div>
}

export default App
