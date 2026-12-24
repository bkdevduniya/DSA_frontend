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
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.63 1.2 3.27.92.1-.72.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.62 5.24-5.11 5.52.4.35.76 1.02.76 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                <span>GitHub</span>
              </a>
              <a href="mailto:codeprep.com@gmail.com">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.75 5.5h16.5c.97 0 1.75.78 1.75 1.75v9.5c0 .97-.78 1.75-1.75 1.75H3.75C2.78 18.5 2 17.72 2 16.75v-9.5c0-.97.78-1.75 1.75-1.75Zm.18 2 7.53 5.53a.93.93 0 0 0 1.08 0l7.53-5.53H3.93Zm16.07 9V9.75l-6.28 4.61a2.94 2.94 0 0 1-3.44 0L4 9.75v6.75h16Z" />
                </svg>
                <span>Email</span>
              </a>
              <a href="https://www.linkedin.com/in/bhoodev-meena-b56b04453" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.46H4.97V9h2.96v9.46ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.01 10.75H15.5v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.76 1.19-1.76 2.43v4.68H9.25V9h2.84v1.29h.04c.4-.74 1.36-1.53 2.8-1.53 3 0 3.53 1.97 3.53 4.53v5.17Z" />
                </svg>
                <span>LinkedIn</span>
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
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} CodePrep. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
