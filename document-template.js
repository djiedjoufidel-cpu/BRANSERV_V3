(function () {
  "use strict";

  const logo = "logo-ets-h-promesse.png";

  window.ETS_DOCUMENT_TEMPLATE = {
    header() {
      return `
        <header class="ets-header">
          <img class="ets-logo"
               src="${logo}"
               alt="Logo ETS H-PROMESSE">

          <div class="ets-company">
            <div class="ets-company-name">ETS H-PROMESSE</div>
            <div class="ets-descriptor">
              Commerce général - Bien-être - Import-export
            </div>
            <div>Yaoundé, Cameroun</div>
          </div>

          <div class="ets-coordinates">
            <div>WhatsApp : +237 651 715 307</div>
            <div>djiedjoufidel@gmail.com</div>
          </div>

          <svg class="ets-header-wave"
               viewBox="0 0 1200 60"
               preserveAspectRatio="none"
               aria-hidden="true">
            <path fill="#075e59"
              d="M0 5 C300 65 700 55 1200 0 L1200 60 L0 60 Z"/>
            <path fill="#078b83"
              d="M0 20 C350 70 800 45 1200 15 L1200 38 C800 68 350 90 0 40 Z"/>
            <path fill="#ffffff"
              d="M0 39 C350 88 800 64 1200 34 L1200 60 L0 60 Z"/>
          </svg>
        </header>`;
    },

    footer() {
      return `
        <footer class="ets-footer">
          <svg class="ets-footer-wave"
               viewBox="0 0 1200 60"
               preserveAspectRatio="none"
               aria-hidden="true">
            <path fill="#078b83"
              d="M0 0 C350 55 800 45 1200 0 L1200 22 C800 68 350 78 0 22 Z"/>
            <path fill="#ffffff"
              d="M0 12 C350 65 800 58 1200 12 L1200 30 C800 76 350 83 0 30 Z"/>
          </svg>

          <div class="ets-footer-title">ETS H-PROMESSE</div>
          <div class="ets-footer-services">
            Cosmétiques • Informatique • Dépannage •
            Habillement et autres services
          </div>
          <div class="ets-footer-thanks">
            Merci pour votre confiance.
          </div>
        </footer>`;
    },

    mount(headerElement, footerElement) {
      if (headerElement) headerElement.innerHTML = this.header();
      if (footerElement) footerElement.innerHTML = this.footer();
    }
  };
})();
