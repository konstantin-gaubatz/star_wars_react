import styles from '../CSS/styles.module.css';
import {allImages} from "../utils/ImagesImport.js";

function HeroTeam() {
    return (
        <section className="float-end w-50 row ms-3 me-0 border border-warning rounded-bottom-5">
            <h2 className="text-center">Dream team</h2>
            {allImages.map((item, index) => (
                <img
                    key={index}
                    className={`${styles.heroTeamImg} col-sm-4 
                ${index === 6 ? styles.roundBotLeft : index === 8 ? styles.roundBotRight : ""}`}
                    src={item}
                    alt={item.split('/').pop().split('.')[0]}
                />
            ))}
        </section>
    );
}

export default HeroTeam;