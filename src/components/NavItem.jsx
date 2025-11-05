const NavItem = ({title, changePage}) => {
    return (
        <li onClick={()=> changePage(title)} className="nav-item btn btn-danger border border-warning">{title}</li>
    );
};

export default NavItem;