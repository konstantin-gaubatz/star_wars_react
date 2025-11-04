function Header() {
    return (
        <header className="rounded-top-5">
            <nav className="fixed-top">
                <ul className="nav d-flex gap-2 ms-5 mt-1">
                    <li className="nav-item btn btn-danger border border-warning">Home</li>
                    <li className="nav-item btn btn-danger border border-warning">About me</li>
                    <li className="nav-item btn btn-danger border border-warning">Star Wars</li>
                    <li className="nav-item btn btn-danger border border-warning">Contact</li>
                </ul>
            </nav>
            <h1 className="text-center fs-1 py-4">Luke Skywalker</h1>
        </header>
    );
}

export default Header;