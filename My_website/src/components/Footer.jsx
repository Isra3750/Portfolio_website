import { FiArrowUp } from 'react-icons/fi'
import '../styles/Footer.css'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p>© {new Date().getFullYear()} Isra Chokwatana</p>
        <a href="#home">Back to top <FiArrowUp /></a>
      </div>
    </footer>
  )
}
