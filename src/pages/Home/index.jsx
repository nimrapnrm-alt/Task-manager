import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="home">
      <motion.div
        className="home-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="home-badge">✨ Your productivity companion</div>
        <h1>Manage Tasks,<br />Stay Focused</h1>
        <p>
          Organize your work with priorities, due dates, and filters.
          Track progress and stay on top of everything that matters.
        </p>
        <div className="home-actions">
          <Link to="/dashboard">
            <button className="btn-primary">Go to Dashboard →</button>
          </Link>
          <Link to="/login">
            <button className="btn-outline">Sign In</button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
