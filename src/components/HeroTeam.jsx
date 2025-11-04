import styles from '../CSS/styles.module.css';
import fr1 from '../assets/friend1.jpg';
import fr2 from '../assets/friend2.jpg';
import fr3 from '../assets/friend3.jpg';
import fr4 from '../assets/friend4.jpg';
import fr5 from '../assets/friend5.jpg';
import fr6 from '../assets/friend6.jpg';
import fr7 from '../assets/friend7.jpg';
import fr8 from '../assets/friend8.jpg';
import fr9 from '../assets/friend9.jpg';

function HeroTeam() {

    const all = [fr1, fr2, fr3, fr4, fr5, fr6, fr7, fr8, fr9];

    return (
        <section className="float-end w-50 row ms-3 me-0 border border-warning rounded-bottom-5">
            <h2 className="text-center">Dream team</h2>
            {all.map((item, index) => (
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