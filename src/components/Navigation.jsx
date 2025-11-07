import NavItem from "./NavItem.jsx";
import {navItems} from "../utils/constants.js";

const Navigation = ({changePage}) => {
    return (
        <nav className="fixed top-3 left-12 flex gap-4">
                {navItems.map(item => <NavItem changePage={changePage} title={item} key={item}/>)}
        </nav>
    );
};

export default Navigation;

