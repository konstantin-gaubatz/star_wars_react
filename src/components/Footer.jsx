import {footerButtons} from "../utils/constants.js";
import FooterButton from "./FooterButton.jsx";

function Footer() {
    return (
        <footer className="rounded-bottom-5 d-flex justify-content-center gap-3 align-items-center">
            {footerButtons.map(item => <FooterButton buttonTitle={item} key={item}/>)}
        </footer>
    );
}

export default Footer;