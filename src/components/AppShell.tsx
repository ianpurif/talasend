import Link from "next/link";
import type { ReactNode } from "react";
import TalaMark from "./TalaMark";

interface AppShellProps {
  children: ReactNode;
  active?: "send" | "guide";
  section?: string;
  title?: string;
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.75 12h14.5M14 6.75 19.25 12 14 17.25" />
    </svg>
  );
}

function GuideIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.25 5.5A2.25 2.25 0 0 1 7.5 3.25H12v16.5H7.5a2.25 2.25 0 0 0-2.25 1V5.5ZM18.75 5.5a2.25 2.25 0 0 0-2.25-2.25H12v16.5h4.5a2.25 2.25 0 0 1 2.25 1V5.5Z" />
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

function WalletIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z" />
      <path d="M15 10h5v4h-5a2 2 0 1 1 0-4Z" />
    </svg>
  );
}

export default function AppShell({
  children,
  active = "send",
  section = "Payments",
  title = "Send money",
}: AppShellProps) {
  const mobileItems = [
    { label: "Send", href: "/send", icon: <SendIcon />, key: "send" },
    { label: "Guide", href: "/guide", icon: <GuideIcon />, key: "guide" },
    {
      label: "Explorer",
      href: "https://stellar.expert/explorer/testnet",
      icon: <ExplorerIcon />,
      key: "explorer",
      external: true,
    },
  ];

  return (
    <div className="app-shell">
      <a className="skip-link" href="#app-content">
        Skip to content
      </a>
      <aside className="app-sidebar">
        <Link className="sidebar-brand" href="/" aria-label="Tala Send home">
          <TalaMark inverted />
        </Link>

        <nav className="sidebar-nav" aria-label="Product navigation">
          <p className="nav-section-label">Workspace</p>
          <Link
            className={`nav-item ${active === "send" ? "nav-item-active" : ""}`}
            href="/send"
            aria-current={active === "send" ? "page" : undefined}
          >
            <SendIcon />
            <span>Send money</span>
          </Link>
          <Link
            className={`nav-item ${active === "guide" ? "nav-item-active" : ""}`}
            href="/guide"
            aria-current={active === "guide" ? "page" : undefined}
          >
            <GuideIcon />
            <span>Getting started</span>
          </Link>
        </nav>

        <div className="sidebar-meta">
          <div className="network-card">
            <div className="network-card-heading">
              <span className="status-dot" />
              <span>Stellar Testnet</span>
            </div>
          </div>

          <nav
            className="sidebar-nav sidebar-nav-secondary"
            aria-label="Resources"
          >
            <a
              className="nav-item"
              href="https://stellar.expert/explorer/testnet"
              target="_blank"
              rel="noreferrer"
            >
              <ExplorerIcon />
              <span>Network explorer</span>
              <span className="external-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              className="nav-item"
              href="https://www.freighter.app/"
              target="_blank"
              rel="noreferrer"
            >
              <WalletIcon />
              <span>Freighter wallet</span>
              <span className="external-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </nav>
        </div>
      </aside>

      <div className="app-stage">
        <header className="app-topbar">
          <Link className="mobile-brand" href="/" aria-label="Tala Send home">
            <TalaMark compact />
            <span>Tala Send</span>
          </Link>
          <div className="topbar-context">
            <span className="topbar-kicker">{section}</span>
            <span className="topbar-divider" />
            <span className="topbar-title">{title}</span>
          </div>
          <div className="topbar-network" title="Stellar Testnet">
            <span className="status-dot" />
            <span>Testnet</span>
          </div>
        </header>

        <main className="app-main" id="app-content">
          {children}
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile product navigation">
        {mobileItems.map((item) => (
          <a
            key={item.label}
            className={`mobile-nav-item ${active === item.key ? "mobile-nav-item-active" : ""}`}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            aria-current={active === item.key ? "page" : undefined}
          >
            {item.icon}
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
