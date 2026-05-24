import { formatCurrentDate } from '../utils/formatters';

export default function Header({ teamName }) {
  return (
    <header className="header">
      <div className="header-left">
        <span className="header-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 17L9 11L13 15L21 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 7H15V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <div className="header-titles">
          <h1 className="header-title">SalesView</h1>
          <p className="header-subtitle">{teamName}</p>
        </div>
      </div>
      <time className="header-date" dateTime="2026-05-23">
        {formatCurrentDate(new Date('2026-05-23'))}
      </time>
    </header>
  );
}
