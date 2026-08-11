import AppShell from "@/components/AppShell";

export default function SendLoading() {
  return (
    <AppShell>
      <div className="page-heading loading-heading" aria-hidden="true">
        <div>
          <span className="skeleton skeleton-kicker" />
          <span className="skeleton skeleton-title" />
          <span className="skeleton skeleton-copy" />
        </div>
      </div>
      <div className="product-layout" aria-label="Loading payment workspace" role="status">
        <div className="product-primary">
          <div className="loading-card loading-wallet-card">
            <span className="skeleton skeleton-line-short" />
            <span className="skeleton skeleton-line" />
            <span className="skeleton skeleton-button" />
          </div>
          <div className="loading-card loading-form-card">
            <span className="skeleton skeleton-line-short" />
            <span className="skeleton skeleton-field" />
            <span className="skeleton skeleton-field skeleton-field-large" />
            <span className="skeleton skeleton-button" />
          </div>
        </div>
        <div className="product-secondary">
          <div className="loading-card loading-side-card" />
          <div className="loading-card loading-side-card" />
        </div>
      </div>
    </AppShell>
  );
}
