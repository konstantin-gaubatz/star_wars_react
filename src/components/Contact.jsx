import r2D2 from '../assets/r2d2.png';
import {useEffect, useState} from "react";
import {baseUrl, periodMonth} from "../utils/constants.js";

const Contact = () => {

    const [planetList, setPlanetList] = useState(null);

    useEffect(() => {
        const curPlanets = JSON.parse(localStorage.getItem('curPlanets'));
        if (curPlanets && ((Date.now() - curPlanets.timestamp) < periodMonth)) {
            setPlanetList(curPlanets.payload);
        } else {
            fetch(`${baseUrl}/v1/planets`)
                .then(response => response.json())
                .then(data => {
                    setPlanetList(data);
                    localStorage.setItem("curPlanets", JSON.stringify({
                        payload: data,
                        timestamp: Date.now()
                    }));
                })
                .catch(error => console.log(error));
        }
    }, []);

    return (
        <div className='flex gap-50 min-h-[calc(100vh-220px)]'>
            <form
                className='w-200 self-start p-10 border-main border-0 rounded-2xl flex flex-col gap-10 bg-gray my-5 tracking-[0.2em]'>
                <div className='flex flex-col border-3 rounded-t-2xl p-3'>
                    <label htmlFor="fname">First Name</label>
                    <input className='p-1 focus:outline-none focus:border-red border-4 rounded' type="text" id="fname"
                           name="firstname" placeholder="Your name.."/>
                </div>
                <div className='flex flex-col border-3 p-3'>
                    <label htmlFor="lname">Last Name</label>
                    <input className=' p-1 focus:outline-none focus:border-red border-4 rounded' type="text" id="lname"
                           name="lastname" placeholder="Your last name.."/>
                </div>
                <div className='flex flex-col border-3 p-3'>
                    <label htmlFor="planet">Your planet</label>
                    <select className=' p-1 focus:outline-none focus:border-red border-4 rounded bg-gray' id="planet"
                            name="planet">
                        {!planetList ? (
                            <option>
                                Loading...</option>
                        ) : (
                            planetList.map(planet => (
                                <option key={planet.id} value={planet.name}>
                                    {planet.name}
                                </option>
                            ))
                        )}
                    </select>
                </div>
                <div className='flex flex-col border-3 p-3 rounded-b-2xl'>
                    <label htmlFor="subject">Your message to me</label>
                    <textarea className=' p-1 focus:outline-none focus:border-red border-4 rounded
                    h-50' id="subject" name="subject" placeholder="Write something to me.."></textarea>

                    <div
                        className='mx-auto tracking-normal mt-4 bg-red border-main border-1 px-2 rounded-md cursor-pointer hover:bg-red-800 hover:text-white active:scale-110'>
                        <input type="button" value="Submit"/>
                    </div>
                </div>
            </form>
            <img className='self-end h-100' src={r2D2} alt='r2d2'/>
        </div>
    );
};

export default Contact;