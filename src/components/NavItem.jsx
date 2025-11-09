import {useContext} from "react";
import {SetPageContext} from "../utils/context.js";

const NavItem = ({title}) => {

    const setPage = useContext(SetPageContext);

    return (
        <div onClick={()=> setPage(title)} className="bg-red border-main border-1 px-2 rounded-md cursor-pointer hover:bg-red-800 hover:text-white active:scale-110">{title}</div>
    );
};

export default NavItem;