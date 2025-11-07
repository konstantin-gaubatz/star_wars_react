import styles from '../CSS/styles.module.css';
import mainImg from '../assets/main.jpg';

function MainHeroImg() {
    return (
        <section className="float-left w-1/4 mr-4">
            <img className={`${styles.mainHeroImg} w-full mr-3 rounded-md`}
                 src={mainImg}
                 alt="Luke Skywalker"/>
        </section>
    );
}

export default MainHeroImg;