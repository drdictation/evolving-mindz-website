'use client';

import { useState } from 'react';

export function DraftBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <aside className="draft-banner" aria-label="Preview notice">
      <div className="container draft-banner-inner">
        <p>
          <strong>Preview draft</strong> — pending Dr Bandaranayake’s clinical and policy review.
          No real bookings or enquiries are processed here.
        </p>
        <button
          type="button"
          className="draft-banner-dismiss"
          onClick={() => setDismissed(true)}
        >
          Hide notice
        </button>
      </div>
    </aside>
  );
}
