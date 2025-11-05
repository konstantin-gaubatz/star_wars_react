import Header from './components/Header.jsx';
import Footer from "./components/Footer.jsx";
import Main from "./components/Main.jsx";
import {useEffect, useState} from "react";
import {baseUrl, navItems} from "./utils/constants.js";

function App() {
    const [page, setPage] = useState(navItems[0]);

    const [lukeInfo, setLukeInfo] = useState(null);

    useEffect(() => {
        fetch(`${baseUrl}/v1/peoples/1`)
            .then(response => response.json())
            .then(data => setLukeInfo(data))
            .catch(error => console.error(error));
    }, []);

    return <div className="container-fluid">
        <Header changePage={setPage}/>
        <Main page={page} lukeInfo={lukeInfo}/>
        <Footer/>
    </div>
}

export default App;
