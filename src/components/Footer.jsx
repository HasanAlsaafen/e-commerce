import { TiSocialLinkedin } from "react-icons/ti";
import { SlSocialGithub } from "react-icons/sl";
import { FaXTwitter } from "react-icons/fa6";
import { SlSocialInstagram } from "react-icons/sl";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-logo">
          <h4>e-commerce</h4>
          <div className="footer-socials">
            <SlSocialInstagram />
            <TiSocialLinkedin />
            <SlSocialGithub />
            <FaXTwitter />
          </div>
        </div>
        <div className="footer-links">
          <h4>App</h4>
          <ul>
            <li>Home</li>
            <li>product</li>
          </ul>
        </div>{" "}
        <div className="footer-contact">
          <h4>Contact</h4>
          <ul>
            <li>
              <FaPhone />
              &nbsp; 0592935904
            </li>
            <li>
              <MdEmail />
              &nbsp; hasansaafen1234@gmail.com
            </li>
          </ul>
        </div>
        <div className="footer-map">
          <h4>Find us</h4>
          <iframe
            width="100%"
            height="100%"
            frameborder="0"
            marginheight="0"
            marginwidth="0"
            src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=palestine+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
          >
            <a href="https://www.mapsdirections.info/it/calcola-la-popolazione-su-una-mappa/">
              popolazione comuni Italia mappa interattiva
            </a>
          </iframe>
        </div>
      </footer>
    </>
  );
}
