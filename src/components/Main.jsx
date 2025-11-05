import Home from "./Home.jsx";
import {navItems} from "../utils/constants.js";
import AboutMe from "./AboutMe.jsx";
import StarWars from "./StarWars.jsx";
import Contact from "./Contact.jsx";

const Main = ({page, lukeInfo}) => {

    switch (page) {
        case navItems[1]:
            return <AboutMe lukeInfo={lukeInfo}/>;
        case navItems[2]:
            return <StarWars/>;
        case navItems[3]:
            return <Contact/>;
        default:
            return <Home/>;
    }
};

export default Main;