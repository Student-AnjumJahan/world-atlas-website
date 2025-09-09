import { IoCallSharp } from "react-icons/io5";
import footerContact from "../../api/footerApi.json"
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
import { NavLink } from "react-router-dom";

export const Footer = () => {

  const footerIcon = {
    MdPlace: <MdPlace />,
    IoCallSharp: <IoCallSharp />,
    TbMailPlus: <TbMailPlus />
  }

  return (
    <footer className='footer-section'>
      <div className='container grid grid-three-cols'>
        {footerContact.map((curData, ind) => {
          const { icon, title, details } = curData;
          return (
            <div key={ind} className="footer-contact">
              <div className="icon">{footerIcon[icon]}</div>
              <div className="footer-contact-text">
                <p>{title}</p>
                <p>{details}</p>
              </div>
            </div>
          )
        })}
      </div>
      <div className="copyright-area">
        <div className="container">
          <p className="footer-p">
            Copyright &copy; 2025, All Right Reserved

          </p>
        </div>
      </div>
    </footer>
  )
}

