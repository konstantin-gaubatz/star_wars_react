import Header from './components/Header.jsx';
import Footer from "./components/Footer.jsx";
import Main from "./components/Main.jsx";
import {useState} from "react";
import {navItems} from "./utils/constants.js";
import {SetPageContext} from "./utils/context.js";

function App() {
    const [page, setPage] = useState(navItems[0]);

    return <div className="flex flex-col min-h-screen mx-2">
        <SetPageContext value={setPage}>
        <Header/>
        </SetPageContext>
        <Main page={page}/>
        <Footer/>
    </div>
}

export default App;
