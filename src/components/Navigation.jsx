import NavItem from "./NavItem.jsx";
import {navItems} from "../utils/constants.js";

const Navigation = () => {
    return (
        <nav className="fixed top-3 left-12 flex gap-4 z-100">
                {navItems.map(item => <NavItem title={item} key={item}/>)}
        </nav>
    );
};

export default Navigation;

