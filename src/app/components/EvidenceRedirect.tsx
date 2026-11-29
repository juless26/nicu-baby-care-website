import { Navigate, useLocation } from 'react-router';

// Evidence & safety now lives on each product page. Old /evidence links,
// including ones with #results, #safety or #regulatory, land on the
// matching part of the Kangarobe page.
export function EvidenceRedirect() {
  const { hash } = useLocation();
  return <Navigate replace to={{ pathname: '/products/kangarobe', hash: hash || '#evidence' }} />;
}
