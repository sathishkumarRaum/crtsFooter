"use client"
import React from 'react';
import Image from "next/image";
import {

    Row,
    Col,
   
  } from "antd";
import FooterLogo from '../../../public/Images/logo_crts.svg';
import Xfactor from '../../../public/Images/xfactor.svg';
import facebook from '../../../public/Images/facebook.svg';
import youtube from '../../../public/Images/youtube.svg';
import linkedin from '../../../public/Images/linkedin.svg';
import insta from '../../../public/Images/insta.svg';
import pintrest from '../../../public/Images/pintrest.svg';

export default function Footer() {
  return (
    <div>
        {/* <!-- ======= Footer ======= --> */}
        <footer>
          <div className="container">
            <Row className=" margin_0">
              <Col md={8} className=" p_left">
                <div className='footer_logo'>
                  <Image src={FooterLogo} alt='footer logo' />
                </div>
              </Col>
              <Col md={8}>
                <div className='footer_address'>
                <p>Global Contact</p><p>Aman Rastogi</p>
                  <p> P : +971 50-661-8094 </p><p>E : Arastogi@Crtsglobal.Com</p>
                </div>
              </Col>
              <Col md={8} className=" p_left  footer_sos_icon">
                <h4>Follow Us</h4>
                <ul className="footer_social_icon text-center">
                  <li className="facebook_a">
                    <a href="#">
                     <Image src={Xfactor} />
                    </a>
                  </li>
                  <li className="youtube_a">
                    <a href="#">
                      <Image src={facebook} />
                    </a>
                  </li>
                  <li className="linkedin_a">
                    <a href="#" className="bg_yellow">
                    <Image src={youtube} />
                    </a>
                  </li>

                  <li className="instagram_a">
                    <a href="#">
                      <Image src={linkedin} />
                    </a>
                  </li>
                  <li className="instagram_a">
                    <a href="#">
                     <Image src={insta} />
                    </a>
                  </li>
                  <li className="instagram_a">
                    <a href="#">
                      <Image src={pintrest} />
                    </a>
                  </li>

                </ul>
              </Col>

            </Row>
            <div className='copy_right'>
              <h6>Copyright © UAE Federal E-Government. All Rights Reserved.</h6>
            </div>
          </div>
        </footer>
    </div>
  )
}
