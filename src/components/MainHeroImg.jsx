import styles from '../CSS/styles.module.css';
import mainImg from '../assets/main.jpg';

function MainHeroImg() {
    return (
        <section className="float-start w-25 me-3">
            <img className={`${styles.mainHeroImg} w-100 rounded-1`}
                 src={mainImg}
                 alt="Luke Skywalker"/>
        </section>
    );
}

export default MainHeroImg;