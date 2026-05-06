export const NavBar = () => {
    return (
        <nav className="absolute top-[5%] z-30">
            <ul className="flex w-full justify-center gap-8 text-lg z-30">
                <li className="nav-item-smooth">
                    <a className="font-bold" href="#about">Blog</a>
                </li>
                <li className="nav-item-smooth">
                    <a className="font-bold" href="#projects">Projects</a>
                </li>
                <li className="nav-item-smooth">
                    <a className="font-bold" href="#contact">Contact</a>
                </li>
            </ul>
        </nav>

    )
}
