'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export default function LavaScripts() {
  useEffect(() => {
    // プリローダーを確実に消すためのフォールバック
    const timer = setTimeout(() => {
      const preloader = document.getElementById('preloader');
      if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
          preloader.style.visibility = 'hidden';
          preloader.style.display = 'none';
        }, 600);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Script src="/lava-assets/js/jquery-2.1.0.min.js" strategy="beforeInteractive" />
      <Script src="/lava-assets/js/popper.js" strategy="afterInteractive" />
      <Script src="/lava-assets/js/bootstrap.min.js" strategy="afterInteractive" />
      <Script src="/lava-assets/js/owl-carousel.js" strategy="afterInteractive" />
      <Script src="/lava-assets/js/scrollreveal.min.js" strategy="afterInteractive" />
      <Script src="/lava-assets/js/waypoints.min.js" strategy="afterInteractive" />
      <Script src="/lava-assets/js/jquery.counterup.min.js" strategy="afterInteractive" />
      <Script src="/lava-assets/js/imgfix.min.js" strategy="afterInteractive" />
      <Script src="/lava-assets/js/custom.js" strategy="lazyOnload" />
    </>
  );
}
