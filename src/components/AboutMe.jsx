import styles from "../CSS/styles.module.css";

const AboutMe = ({lukeInfo}) => {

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