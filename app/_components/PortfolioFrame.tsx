import type { ReactNode } from "react";
import { Particles } from "../_portfolio/desktop/Particles";

export function PortfolioFrame({ children }: { children: ReactNode }) {
  return (
    <div className="frame">
      <header className="edge mono">
        <div>
          <span>Anzar.sh</span>
          <span>Origin: Kerala</span>
        </div>
        <div>
          <span>LOGIC OVER NOISE</span>
          <span>QUALITY OVER HYPE</span>
        </div>
      </header>
      {children}
      <Particles />
      <div className="project-loader" role="status">Loading project</div>
    </div>
  );
}

export function PortfolioFooter({ children }: { children: ReactNode }) {
  return (
    <footer className="edge mono">
      <div>
        <span>Local Time</span>
        <span className="desktop-only">India / IST</span>
        <span className="mobile-only">India · IST</span>
      </div>
      {children}
      <div className="desktop-only">
        <span>Status: Available</span>
        <span>Mode: Build</span>
      </div>
      <div className="mobile-only">
        <span>
          Status <small>- Open</small>
        </span>
        <span>
          Mode <small>- Build</small>
        </span>
      </div>
    </footer>
  );
}
