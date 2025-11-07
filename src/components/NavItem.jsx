const NavItem = ({title, changePage}) => {
    return (
        <div onClick={()=> changePage(title)} className="bg-red border-main border-1 px-2 rounded-md cursor-pointer hover:bg-red-800 hover:text-white active:scale-110">{title}</div>
    );
};

export default NavItem;