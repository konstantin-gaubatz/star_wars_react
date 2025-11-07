import {allFriendImagesSrc} from "../utils/ImagesImport.js";
import Friend from "./Friend.jsx";

function HeroTeam() {
    return (
        <section className="float-right w-1/2 grid grid-cols-3  gap-1 border rounded-b-4xl mb-2 ml-2">
            <h2 className="text-center col-span-3 text-2xl">Dream team</h2>
            {allFriendImagesSrc.map((item, index) => <Friend picSrc={item} position={index + 1} key={index}/>)}
        </section>
    );
}

export default HeroTeam;