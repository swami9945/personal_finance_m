import { Link } from "react-router-dom";

function Header({ title, subtitle }) {
  return (
    <header className="header">

      {/* PAGE TITLE */}
      <div className="header-title">
        <h1>{title}</h1>

        {subtitle && (
          <p>{subtitle}</p>
        )}
      </div>

      {/* HEADER ACTIONS */}
      <div className="header-actions">

        {/* AI ASSISTANT */}
        <Link
          to="/assistant"
          className="ai-assistant-button"
        >
          🤖 AI Assistant
        </Link>

      

       

      </div>

    </header>
  );
}

export default Header;