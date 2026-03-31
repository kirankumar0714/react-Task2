import React, { lazy, Suspense } from 'react';
const LazyComponent = lazy(() => import('./Profile'));

function MyComponent() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent/>
    </Suspense>
  );
}

export default MyComponent;