import Link from "next/link";
import type { ReactNode } from "react";
import TalaMark from "./TalaMark";

interface AppShellProps {
  children: ReactNode;
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.75 12h14.5M14 6.75 19.25 12 14 17.25" />
    </svg>
  );
}

function ActivityIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 7.75h11.5M13.5 4.75l3 3-3 3M19 16.25H7.5M10.5 13.25l-3 3 3 3" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.25" />
      <path d="M9.75 9.5a2.35 2.35 0 0 1 4.54.83c0 1.9-2.29 2.04-2.29 3.67M12 17.25h.01" />
    </svg>
  );
}

function ExplorerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.25" />
      <path d="m14.75 9.25-1.6 3.9-3.9 1.6 1.6-3.9 3.9-1.6Z" />
    </svg>
  );
}

const mobileItems = [
  { label: "Send", href: "/send", icon: <SendIcon /> },
  { label: "Activity", href: "/send#activity", icon: <ActivityIcon /> },
  {
    label: "Explorer",
    href: "https://stellar.expert/explorer/testnet",
    icon: <ExplorerIcon />,
    external: true,
  },
];

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <TalaMark inverted />
        </div>

        <nav className="sidebar-nav" aria-label="Product navigation">
          <p className="nav-section-label">Workspace</p>
          <Link className="nav-item nav-item-active" href="/send" aria-current="page">
            <SendIcon />
            <span>Send money</span>
          </Link>
          <a className="nav-item" href="#activity">
            <ActivityIcon />
            <span>Activity</span>
          </a>
        </nav>

        <div className="sidebar-meta">
          <div className="network-card">
            <div className="network-card-heading">
              <span className="status-dot" />
              <span>Stellar Testnet</span>
            </div>
            <p>Transactions use test XLM and have no monetary value.</p>
          </div>

          <nav className="sidebar-nav sidebar-nav-secondary" aria-label="Resources">
            <a
              className="nav-item"
              href="https://stellar.expert/explorer/testnet"
              target="_blank"
              rel="noreferrer"
            >
              <ExplorerIcon />
              <span>Network explorer</span>
              <span className="external-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              className="nav-item"
              href="https://www.freighter.app/"
              target="_blank"
              rel="noreferrer"
            >
              <HelpIcon />
              <span>Wallet help</span>
              <span className="external-arrow" aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </aside>

      <div className="app-stage">
        <header className="app-topbar">
          <div className="mobile-brand">
            <TalaMark compact />
            <span>Tala Send</span>
          </div>
          <div className="topbar-context">
            <span className="topbar-kicker">Payments</span>
            <span className="topbar-divider" />
            <span className="topbar-title">Send money</span>
          </div>
          <div className="topbar-network" title="Stellar Testnet">
            <span className="status-dot" />
            <span>Testnet</span>
          </div>
        </header>

        <main className="app-main">{children}</main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile product navigation">
        {mobileItems.map((item, index) => (
          <a
            key={item.label}
            className={`mobile-nav-item ${index === 0 ? "mobile-nav-item-active" : ""}`}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
          >
            {item.icon}
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
