import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-ps">P.S. 🥱 Copyrights? You are already mine</p>
        <p className="footer-copyright">© 2026 All Rights Reserved</p>
        <p className="footer-crafted">
          Crafted by <a 
            href="https://www.instagram.com/harish_ragavendar___/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-name"
          >
            <span className="bold-letter">H</span>arish <span className="bold-letter">R</span>agavendar
          </a>
        </p>
      </div>
    </footer>
  )
}
