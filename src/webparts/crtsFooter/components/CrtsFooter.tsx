import * as React from "react";
import "./CrtsFooter.scss";
import type { ICrtsFooterProps } from "./ICrtsFooterProps";
import { Row, Col } from "antd";
import FooterLogo from "../assets/logo_crts.svg";
import Xfactor from "../assets/xfactor.svg";
import facebook from "../assets/facebook.svg";
import youtube from "../assets/youtube.svg";
import linkedin from "../assets/linkedin.svg";
import insta from "../assets/insta.svg";
import pintrest from "../assets/pintrest.svg";

export default class CrtsFooter extends React.Component<ICrtsFooterProps> {
  public render(): React.ReactElement<ICrtsFooterProps> {
    const {
      Phone,
      Email,
      Address,
      Twitter,
      Facebook,
      Youtube,
      LinkedIn,
      Instagram,
      Thread,
    } = this.props;
    if (Facebook) {
      console.log(Facebook);
    }

    return (
      <>
        {Phone && Email && Address ? (
          <div>
            {/* <!-- ======= Footer ======= --> */}
            <footer>
              <div className="container">
                <Row className=" margin_0">
                  <Col md={8} className=" p_left">
                    <div className="footer_logo">
                      <img src={FooterLogo} alt="footer logo" />
                    </div>
                  </Col>
                  <Col md={8}>
                    <div className="footer_address">
                      <p>Global Contact</p>
                      <p>{Address}</p>
                      <p> P : +971 {Phone} </p>
                      <p>E : {Email}</p>
                    </div>
                  </Col>
                  <Col md={8} className=" p_left  footer_sos_icon">
                    <h4>Follow Us</h4>
                    <ul className="footer_social_icon text-center">
                      <li className="facebook_a">
                        <a href={Facebook.Description}>
                          <img src={Xfactor} />
                        </a>
                      </li>
                      <li className="youtube_a">
                        <a href={Youtube.Description}>
                          <img src={facebook} />
                        </a>
                      </li>
                      <li className="linkedin_a">
                        <a href={LinkedIn.Description} className="bg_yellow">
                          <img src={youtube} />
                        </a>
                      </li>

                      <li className="instagram_a">
                        <a href={Instagram.Description}>
                          <img src={linkedin} />
                        </a>
                      </li>
                      <li className="instagram_a">
                        <a href={Twitter.Description}>
                          <img src={insta} />
                        </a>
                      </li>
                      <li className="instagram_a">
                        <a href={Thread.Description}>
                          <img src={pintrest} />
                        </a>
                      </li>
                    </ul>
                  </Col>
                </Row>
                <div className="copy_right">
                  <h6>
                    Copyright © UAE Federal E-Government. All Rights Reserved.
                  </h6>
                </div>
              </div>
            </footer>
          </div>
        ) : (
          <div></div>
        )}
      </>
    );
  }
}
