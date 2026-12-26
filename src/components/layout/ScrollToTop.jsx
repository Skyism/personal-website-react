import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const HEADER_OFFSET = 90;

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    const top = target
      ? target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
      : 0;
    window.scrollTo(0, top);
  }, [pathname, hash]);

  return null;
}
