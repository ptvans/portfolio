import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import './About.css';
import './ColorBrewer.css';

const TOOL_URL = 'https://www.getthom.com/huebrew/';

function ColorBrewer({ theme, toggleTheme }) {
  // HashRouter keeps the scroll position from the home page; start at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="home about-page">
      <div className="home-container">
        <Link to="/" className="about-back" aria-label="Back to home">
          <img src="./images/paul-blue-avatar-pfp.jpg" alt="" className="avatar-image" />
        </Link>

        <header className="about-header">
          <h1>ColorBrewer 2.0</h1>
          <p className="about-lede">
            A tool for choosing color palettes that make data easier to read.
          </p>
        </header>

        <figure className="colorbrewer-preview">
          <a href={TOOL_URL}>
            <img
              src="./images/colorbrewer/preview.png"
              alt="ColorBrewer 2.0 showing a seven-class yellow, green and blue palette applied to a county map, with its hex values listed beside it"
              width="2400"
              height="1600"
            />
          </a>
        </figure>

        <section className="about-block">
          <h2>What it is</h2>
          <p>
            Cartographer Cynthia Brewer developed ColorBrewer to help people pick colors for maps.
            You choose how many classes your data has and what kind of data it is, then preview the
            palette on a map and copy the color values.
          </p>
          <p>Its palettes come in three types:</p>
          <p>
            <strong>Sequential</strong> for values that run from low to high.{' '}
            <strong>Diverging</strong> for values that spread in two directions from a midpoint.{' '}
            <strong>Qualitative</strong> for categories with no inherent order.
          </p>
          <p>
            You can also narrow the choices to palettes that are colorblind safe, print friendly or
            photocopy safe.
          </p>
        </section>

        <section className="about-block">
          <h2>Why I keep coming back</h2>
          <p>
            Again and again in my career, I have returned to ColorBrewer to generate color palettes
            for data visualizations. The advice was written for maps, and it carries over well to
            charts and dashboards.
          </p>
          <p>
            <a href={TOOL_URL} className="colorbrewer-cta">Open ColorBrewer →</a>
          </p>
        </section>

        <p className="colorbrewer-credit">
          Color specifications and designs developed by Cynthia Brewer (
          <a href="https://colorbrewer2.org/" target="_blank" rel="noopener noreferrer">
            colorbrewer2.org
          </a>
          ). Original web tool by Axis Maps; the version linked here is an updated fork.
        </p>

        <footer className="home-footer">
          <div className="footer-brand">
            <img src="./images/th-logo.png" alt="Thom" className="footer-logo" />
            <p>© 2026</p>
          </div>
          <div className="theme-toggle">
            <button className={theme === 'light' ? '' : 'inactive'} onClick={toggleTheme}>
              Light
            </button>
            <button className={theme === 'dark' ? '' : 'inactive'} onClick={toggleTheme}>
              Dark
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default ColorBrewer;
