import styles from '../CSS/styles.module.css';

const Friend = ({picSrc, position}) => {
    let friendStyles = `${styles.heroTeamImg} col-sm-4 p1`;

    if (position === 7) {
        friendStyles += ` ${styles.roundBotLeft}`
    }
    if (position === 9) {
        friendStyles += ` ${styles.roundBotRight}`
    }
    return (
        <img className={friendStyles} src={picSrc} alt={picSrc.split("/").pop().split(".")[0]}/>
    );
};

export default Friend;