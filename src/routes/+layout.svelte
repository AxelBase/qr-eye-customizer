<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { slide } from 'svelte/transition';
  import { onMount } from 'svelte';

  // --- Theme Logic ---
  let isDarkMode = false;

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    const theme = isDarkMode ? 'dark' : 'light';
    document.body.setAttribute('data-bs-theme', theme);
  }

  // --- BMAC Logic ---
  const paypalUsername = 'AxelLab427'; 
  const donationAmounts = [1, 3, 5, 10];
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
</script>

<div class="d-flex flex-column min-vh-100">
  
  <header class="fixed-top p-3" style="z-index: 1040;">
    <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center">
      
      <a href="{base}/" class="d-flex align-items-center gap-3 text-decoration-none logo-group">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-brand-logo" />
        <span class="fs-4 fw-bold" style="color: var(--text-main);">AxelBase</span>
      </a>

      <div class="d-flex align-items-center gap-3">
        
        <ul class="d-none d-lg-flex list-unstyled m-0 gap-1 align-items-center">
          <li><a class="nav-link" href="{base}/">Home</a></li>
          <li><a class="nav-link" href="{base}/#about">About</a></li>
          <li><a class="nav-link" href="{base}/#how-to">How to</a></li>
          <li><a class="nav-link" href="{base}/#faq">FAQ</a></li>
          <li><a class="nav-link" href="{base}/blog">Blog</a></li>
        </ul>

        <div class="position-relative d-none d-md-block" use:clickOutside on:click_outside={closeDropdown}>
          <button class="bmac-button" on:click={toggleDropdown}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
               <path d="M12.35,22.2L12,22A10,10,0,0,1,2,12V10A2,2,0,0,1,4,8H7.2A5.13,5.13,0,0,1,12,3A5.13,5.13,0,0,1,16.8,8H20A2,2,0,0,1,22,10V12A10,10,0,0,1,12.35,22.2M4,10V12A8,8,0,0,0,12,20A8,8,0,0,0,20,12V10H16.8A5.11,5.11,0,0,1,12.5,5.12A5.15,5.15,0,0,1,7.2,10H4Z"/>
            </svg>
            <span class="d-none d-xl-inline">Buy me a coffee</span>
          </button>
          
          {#if isDropdownOpen}
            <div class="bmac-dropdown glass" transition:slide={{ duration: 200 }}>
              {#each donationAmounts as amount}
                <a href="https://paypal.me/{paypalUsername}/{amount}" target="_blank" rel="noopener noreferrer" on:click={closeDropdown}>
                  ${amount}
                </a>
              {/each}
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
        &copy; {new Date().getFullYear()} AxelBase QR Customizer. 
        <a href="{base}/privacy" class="text-decoration-none ms-2" style="color: var(--brand-violet);">Privacy</a> &bull; 
        <a href="{base}/terms" class="text-decoration-none" style="color: var(--brand-violet);">Terms</a>
      </small>
    </div>
  </footer>

</div>

<style>
  /* Local Component Styles */
  .navbar-brand-logo { height: 35px; width: auto; transition: transform 0.3s; }
  .logo-group:hover .navbar-brand-logo { transform: rotate(15deg) scale(1.1); }

  .bmac-button {
    background-color: #FFDD00;
    color: #4A192C;
    border: none;
    padding: 8px 20px;
    border-radius: 50px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  }
  .bmac-button svg { width: 18px; height: 18px; }
  .bmac-button:hover { transform: translateY(-3px) scale(1.05); box-shadow: 0 8px 20px rgba(255, 221, 0, 0.4); }

  .bmac-dropdown {
    position: absolute;
    top: 120%;
    right: 0;
    min-width: 120px;
    border-radius: 15px;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    z-index: 1050;
  }
  .bmac-dropdown a {
    display: block;
    text-align: center;
    padding: 8px;
    text-decoration: none;
    color: var(--brand-violet);
    font-weight: bold;
    border-radius: 10px;
    transition: background 0.2s;
  }
  .bmac-dropdown a:hover { background: rgba(255,255,255,0.5); }
</style>