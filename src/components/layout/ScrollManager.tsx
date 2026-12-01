import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Al cambiar de página sube al inicio; al cambiar el ancla (#seccion) desplaza hasta esa sección.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}
