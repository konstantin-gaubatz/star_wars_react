import styles from "../CSS/styles.module.css";
import {useEffect, useState} from "react";
import {baseUrl, periodMonth} from "../utils/constants.js";

const AboutMe = () => {
    const [lukeInfo, setLukeInfo] = useState(null);

    useEffect(() => {
        const mainHero = JSON.parse(localStorage.getItem("mainHero"));
        if (mainHero && ((Date.now() - mainHero.timestamp) < periodMonth)) {
            setLukeInfo(mainHero.payload);
        } else {
            fetch(`${baseUrl}/v1/peoples/1`)
                .then(response => response.json())
                .then(data => {
                    setLukeInfo(data);
                    localStorage.setItem("mainHero", JSON.stringify({
                        payload: data,
                        timestamp: Date.now()
                    }));
                })
                .catch(error => console.error(error));
        }
    }, []);

    if (!lukeInfo) {
        return (
            <p className={`${styles.farGalaxy} text-4xl`}>
                <span
                    className='w-12 h-12 border-12 border-main border-t-black rounded-full animate-spin inline-block'></span>
                Loading...
            </p>
        )
    } else {
        return (
            <div className='text-4xl'>
                <h2>{lukeInfo.name}</h2>
                <p className={`${styles.farGalaxy}`}> Height: {lukeInfo.height} cm.</p>
                <p className={`${styles.farGalaxy}`}> Mass: {lukeInfo.mass} kg.</p>
                <p className={`${styles.farGalaxy}`}> Skin color: {lukeInfo.skin_color}.</p>
                <p className={`${styles.farGalaxy}`}> Eye color: {lukeInfo.eye_color}.</p>
                <p className={`${styles.farGalaxy}`}>
                    Birth year: {lukeInfo.birth_year.split('BB')[0]} years before the Battle of Yavin.
                </p>
                <p className={`${styles.farGalaxy}`}> Gender: {lukeInfo.gender}.</p>
            </div>
        );
    }

};

export default AboutMe;