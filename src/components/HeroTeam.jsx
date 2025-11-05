import {allFriendImagesSrc} from "../utils/ImagesImport.js";
import Friend from "./Friend.jsx";

function HeroTeam() {
    return (
        <section className="float-end w-50 row ms-3 me-0 border border-warning rounded-bottom-5">
            <h2 className="text-center">Dream team</h2>
            {allFriendImagesSrc.map((item, index) => <Friend picSrc={item} position={index + 1} key={index}/>)}
        </section>
    );
}

export default HeroTeam;