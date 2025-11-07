import styles from "../CSS/styles.module.css";
import {starWarsInfo} from "../utils/constants.js";

const StarWars = () => {
    return (
        <div className={`${styles.farGalaxy} text-4xl`}>
            {starWarsInfo}
        </div>
    );
};

export default StarWars;