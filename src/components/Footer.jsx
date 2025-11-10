import {footerButtons} from "../utils/constants.js";
import FooterButton from "./FooterButton.jsx";

function Footer() {
    return (
        <footer className="clear-both rounded-b-3xl h-20 bg-gray flex items-center justify-center gap-3 mt-auto">
            {footerButtons.map(item => <FooterButton buttonTitle={item} key={item}/>)}
        </footer>
    );
}

export default Footer;