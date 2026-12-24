import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import axios from "./api/axios.js";
import Nav from "./nav.jsx";
import "./App.css";


const App = () => {
  const [authChecked, setAuthChecked] = useState(false);
  const [userData, setUserData] = useState();

  useEffect(() => {
    let isMounted = true;

    async function getUser() {
      try {
        const response = await axios.get("/app",{
          headers: {
            'Content-Type': 'application/json'
          }
        });
        if (isMounted) setUserData(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
        if (isMounted) setUserData(null);
      } finally {
        if (isMounted) setAuthChecked(true);
      }
    }
    getUser();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="app-container">
    
    
       <Nav userData={userData} authChecked={authChecked} />
      
      <main className="app-main">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
      
      <footer className="app-footer">
        <div className="footer-content">
          <section className="footer-section" aria-labelledby="footer-contact-heading">
            <h3 id="footer-contact-heading">Contact Us</h3>
            <div className="social-links">
              <a href="https://github.com/bkdevduniya" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github" aria-hidden="true"></i> GitHub
              </a>
              <a href="mailto:codeprep.com@gmail.com">
                <i className="fas fa-envelope" aria-hidden="true"></i> Email
              </a>
              <a href="https://www.linkedin.com/feed/?trk=sem-ga_campid.14650114788_asid.150089839322_crid.656569072777_kw.www%20linkedin_d.c_tid.kwd-2246447582_n.g_mt.e_geo.9301027" 
                 target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin" aria-hidden="true"></i> LinkedIn
              </a>
            </div>
          </section>
          
          <nav className="footer-section" aria-labelledby="footer-quick-links-heading">
            <h3 id="footer-quick-links-heading">Quick Links</h3>
            <div className="quick-links">
              <a href="/about">About Us</a>
              <a href="/services">Services</a>
              <a href="/privacy">Privacy Policy</a>
            </div>
          </nav>
          
          <section className="footer-section" aria-labelledby="footer-location-heading">
            <h3 id="footer-location-heading">Contact Info</h3>
            <p className="footer-location">
              <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
              <span>IIT ROORKEE, jawahar bhawan</span>
            </p>
          </section>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} CodePrep. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
