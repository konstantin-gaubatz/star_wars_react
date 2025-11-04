import NavItem from "./NavItem.jsx";
import {navItems} from "../utils/constants.js";

const Navigation = () => {
    return (
        <nav className="fixed-top">
            <ul className="nav d-flex gap-2 ms-5 mt-1">
                {navItems.map(item => <NavItem title={item} key={item}/>)}
            </ul>
        </nav>
    );
};

export default Navigation;

