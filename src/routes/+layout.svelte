<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { slide, fly } from 'svelte/transition';
  import { onMount } from 'svelte';

  // --- Theme Logic ---
  let isDarkMode = false;

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    const theme = isDarkMode ? 'dark' : 'light';
    document.body.setAttribute('data-bs-theme', theme);
  }

  // --- Buy Me a Coffee + Bitcoin Dropdown Logic ---
  let isDropdownOpen = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }

  const currentYear = new Date().getFullYear();
</script>

<div class="d-flex flex-column min-vh-100">

  <header class="fixed-top p-3" style="z-index: 1040;">
    <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center">

      <a href="{base}/" class="d-flex align-items-center gap-3 text-decoration-none logo-group">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-brand-logo" />
        <span class="fs-4 fw-bold" style="color: var(--text-main);">AxelBase</span>
      </a>

      <div class="d-flex align-items-center gap-3">

        <ul class="d-none d-lg-flex list-unstyled m-0 gap-4 align-items-center">
          <li><a class="nav-link" href="{base}/">Home</a></li>
          <li><a class="nav-link" href="{base}/#about">About</a></li>
          <li><a class="nav-link" href="{base}/#how-to">How to</a></li>
          <li><a class="nav-link" href="{base}/#faq">FAQ</a></li>
          <li><a class="nav-link" href="{base}/blog">Blog</a></li>
        </ul>

        <!-- Buy Me a Coffee Button + Dropdown (File 1 style adapted to File 2) -->
        <div class="position-relative d-none d-md-block" use:clickOutside on:click_outside={closeDropdown}>
          <button
            class="bmac-button d-flex align-items-center gap-2 px-4 py-2 rounded-pill shadow-sm"
            on:click={toggleDropdown}
            aria-label="Support options"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
            </svg>
            <span class="d-none d-xl-inline fw-semibold">Buy me a Coffee</span>
          </button>

          {#if isDropdownOpen}
            <div
              class="bmac-dropdown glass mt-2"
              transition:fly={{ y: -10, duration: 250 }}
              style="position: absolute; top: 100%; right: 0; width: 260px;"
            >
              <a
                href="https://buymeacoffee.com/axelbase"
                target="_blank"
                rel="noopener"
                on:click={closeDropdown}
              >
                <span class="amount">$3</span> One Coffee
              </a>

              <a
                href="https://buymeacoffee.com/axelbase"
                target="_blank"
                rel="noopener"
                on:click={closeDropdown}
              >
                <span class="amount">$5</span> Two Coffees
              </a>

              <a
                href="https://buymeacoffee.com/axelbase"
                target="_blank"
                rel="noopener"
                on:click={closeDropdown}
              >
                <span class="amount">$10</span> Three Coffees
              </a>

              <a
                href="https://buymeacoffee.com/axelbase"
                target="_blank"
                rel="noopener"
                on:click={closeDropdown}
                class="custom-amount"
              >
                Custom Amount
              </a>

              <a
                href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
                target="_blank"
                rel="noopener"
                on:click={closeDropdown}
                class="custom-amount bitcoin-option"
              >
                Buy via Crypto (Bitcoin)
              </a>
            </div>
          {/if}
        </div>

        <button class="theme-toggle-btn" on:click={toggleTheme} aria-label="Toggle Dark Mode">
          {#if isDarkMode}
            <i class="bi bi-sun-fill"></i>
          {:else}
            <i class="bi bi-moon-stars-fill"></i>
          {/if}
        </button>

      </div>
    </nav>
  </header>

  <main class="flex-grow-1 position-relative" style="padding-top: 100px;">
    <slot />
  </main>

  <footer class="glass border-top py-4 mt-auto">
    <div class="container text-center">
      <small class="text-muted">
        © {currentYear} AxelBase QR Customizer.
        <a href="{base}/privacy" class="text-decoration-none ms-2" style="color: var(--brand-violet);">Privacy</a> •
        <a href="{base}/terms" class="text-decoration-none" style="color: var(--brand-violet);">Terms</a>
      </small>
    </div>
  </footer>

</div>

<style>
  /* ── Keep most of File 2 button & glass style ── */
  .navbar-brand-logo {
    height: 35px;
    width: auto;
    transition: transform 0.3s;
  }
  .logo-group:hover .navbar-brand-logo {
    transform: rotate(15deg) scale(1.1);
  }

  /* Adapted BMAC button - File 1 colors + File 2 rounded/glass feel */
  .bmac-button {
    background: var(--brand-green, #008f39);
    color: white;
    border: none;
    font-weight: 600;
    font-size: 0.95rem;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }

  .bmac-button:hover {
    background: var(--brand-green-hover, #007233);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 143, 57, 0.25);
  }

  /* Dropdown - File 1 layout + File 2 glass */
  .bmac-dropdown {
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,0.12);
    box-shadow: 0 12px 32px rgba(0,0,0,0.25);
    background: rgba(255,255,255,0.08);
    backdrop-filter: blur(12px);
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--text-main);
    text-decoration: none;
    font-size: 0.97rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(255,255,255,0.12);
    color: var(--brand-green, #008f39);
    padding-left: 28px;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--brand-green, #008f39);
    font-size: 1.1rem;
    min-width: 60px;
    text-align: right;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--brand-green, #008f39);
    border-top: 1px solid rgba(255,255,255,0.1);
    justify-content: center !important;
    padding: 14px;
  }

  .bitcoin-option {
    color: #f7931a !important;
    font-weight: 600;
  }

  .bitcoin-option:hover {
    background: rgba(247, 147, 26, 0.12) !important;
    color: #f7931a !important;
  }

  /* Theme toggle (from File 2) */
  .theme-toggle-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: rgba(255,255,255,0.1);
    border: none;
    color: var(--text-main);
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
  }

  .theme-toggle-btn:hover {
    background: rgba(255,255,255,0.2);
    transform: scale(1.08);
  }
</style>