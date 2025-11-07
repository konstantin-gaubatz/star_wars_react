import styles from '../CSS/styles.module.css';
import {baseUrl} from "../utils/constants.js";
import {useEffect, useState} from "react";

function MainText() {
    const [openingCrawl, setOpeningCrawl] = useState();

    useEffect(() => {
        const mainText = sessionStorage.getItem("mainText");

        if (mainText) {
            setOpeningCrawl(mainText);
        } else {

            const episode = Math.floor(Math.random() * 6) + 1;
            fetch(`${baseUrl}/v1/films/${episode}`)
                .then(response => response.json())
                .then(data => {
                    setOpeningCrawl(data.opening_crawl);
                    sessionStorage.setItem("mainText", data.opening_crawl);
                })
                .catch(() => setOpeningCrawl('Error on fetch opening crawl'))
        }
    }, []);

    if(openingCrawl) {

        return (
            <p className={`${styles.farGalaxy} tracking-[0.2em] leading-12 text-4xl`}>
                {openingCrawl}
            </p>
        );
    } else {

        return (
            <p className={`${styles.farGalaxy} fs-2`}>
                <span className={'spinner-border'}></span>
                Loading...
            </p>
        );
    }
}

export default MainText;