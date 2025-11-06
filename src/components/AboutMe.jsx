import styles from "../CSS/styles.module.css";
import {useEffect, useState} from "react";
import {baseUrl, periodMonth} from "../utils/constants.js";

const AboutMe = () => {
    const [lukeInfo, setLukeInfo] = useState(null);

    useEffect(() => {
        const mainHero = JSON.parse(localStorage.getItem("mainHero"));
        if(mainHero && ((Date.now() - mainHero.timestamp) < periodMonth)) {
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
            <p className={`${styles.farGalaxy} fs-2`}>
                <span className={'spinner-border'}></span>
                Loading...
            </p>
        )
    } else {
        return (
            <div>
                <h2>{lukeInfo.name}</h2>
                <p className={`${styles.farGalaxy} fs-5`}> Height: {lukeInfo.height} cm.</p>
                <p className={`${styles.farGalaxy} fs-5`}> Mass: {lukeInfo.mass} kg.</p>
                <p className={`${styles.farGalaxy} fs-5`}> Skin color: {lukeInfo.skin_color}.</p>
                <p className={`${styles.farGalaxy} fs-5`}> Eye color: {lukeInfo.eye_color}.</p>
                <p className={`${styles.farGalaxy} fs-5`}>
                    Birth year: {lukeInfo.birth_year.split('BB')[0]} years before the Battle of Yavin.
                </p>
                <p className={`${styles.farGalaxy} fs-5`}> Gender: {lukeInfo.gender}.</p>
            </div>
        );
    }

};

export default AboutMe;