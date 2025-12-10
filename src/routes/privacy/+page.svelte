<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | AxelBase – Eye-Style QR Customizer</title>
  <meta name="description" content="We collect zero personal data. Your text, colors, and generated QR codes never leave your device." />
  <meta property="og:title" content="Privacy Policy | AxelBase – Eye-Style QR Customizer" />
  <meta property="og:description" content="We collect zero personal data. Your text, colors, and generated QR codes never leave your device." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container post-layout" style="animation: fadeIn 0.8s ease-out;">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose glass-card p-4 p-md-5">
    <h1>Privacy Policy</h1>
    <p class="post-meta">Effective Date: December 10, 2025</p>

    <p>At <strong>AxelBase</strong>, your privacy is our highest priority. The Eye-Style QR Customizer is built from the ground up as a <strong>completely client-side, zero-data-collection</strong> web application. This means <em>nothing you type, choose, or generate ever leaves your browser</em>.</p>

    <h2>No Data Collection</h2>
    <p>We do not collect, store, log, or transmit any of the following:</p>
    <ul>
      <li><strong>Text content</strong> you enter for QR encoding</li>
      <li><strong>Color selections</strong> (foreground or background)</li>
      <li><strong>Generated QR images</strong> or download activity</li>
      <li><strong>IP addresses, browser fingerprints, or location data</strong></li>
      <li><strong>Usage analytics, cookies, or tracking pixels</strong></li>
    </ul>
    <p>All QR generation happens instantly in your browser using JavaScript and the open-source <em>qr-code-styling</em> library. No server is involved at any stage.</p>

    <h2>How It Works</h2>
    <p>When you create an Eye-Style QR Code:</p>
    <ul>
      <li>The text is processed locally using pure JavaScript</li>
      <li>Colors and sizes are applied directly to a canvas element</li>
      <li>The final image is generated on-the-fly and offered for download</li>
      <li>Only a session-based counter (stored in sessionStorage) tracks how many QR codes you’ve created this session — solely for naming files like “AxelBase – Eye-Style QR Code 3.png”</li>
    </ul>
    <p>This counter is cleared automatically when you close the tab or browser.</p>

    <h2>Third-Party Services</h2>
    <p>We use only static CDNs to deliver Bootstrap CSS and the QR library. These do not set cookies or track users. No analytics, advertising, or external services are loaded.</p>

    <h2>Your Rights & Security</h2>
    <p>Because we collect nothing, we comply by default with <strong>GDPR</strong>, <strong>CCPA</strong>, <strong>LGPD</strong>, and all global privacy regulations. You never need to request deletion — there is simply nothing to delete.</p>

    <h2>Changes to This Policy</h2>
    <p>We may update this policy only if new features are added that change data practices. Any changes will be clearly announced on this page with the updated effective date.</p>

    <p class="italic-note">Your creativity stays yours. Your data stays on your device. That’s the AxelBase promise.</p>
  </article>
</div>

<style>
  /* --- Prose Styling (Copied from post1) --- */

  /* Color Variables for Prose content, uses global variables for theme-awareness */
  :root {
    --prose-text-primary: var(--text-main);
    --prose-text-secondary: var(--text-muted);
    --prose-accent-primary: var(--brand-violet);
    --prose-accent-secondary: var(--brand-violet-light);
    --prose-border-color: var(--glass-border);
  }

  /* --- FIX: DARK MODE CONTRAST OVERRIDES --- */
  :global([data-bs-theme="dark"]) {
    --prose-text-primary: var(--text-dark-contrast); 
    --prose-text-secondary: var(--text-muted-dark); 
    /* FIX: Override headings color to a brighter accent in dark mode */
    --prose-accent-primary: var(--prose-accent-secondary); 
  }
  /* ------------------------------------------- */

  .post-layout {
    max-width: 900px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .prose {
    line-height: 1.8;
    color: var(--prose-text-primary);
    transition: background 0.3s ease;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--prose-text-secondary);
  }
  .breadcrumbs a {
    color: var(--prose-accent-primary);
    transition: color 0.2s;
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
    color: var(--prose-accent-secondary);
  }
  .breadcrumbs p {
    margin: 0;
  }

  /* Headings */
  .prose h1, .prose h2{
    color: var(--prose-accent-primary);
    font-weight: 700;
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--prose-border-color);
    padding-bottom: 0.5rem;
  }

  /* Paragraphs and Text */
  .prose p {
    color: var(--prose-text-primary);
  }

  .prose .post-meta {
    color: var(--prose-text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--prose-border-color);
    padding-bottom: 1rem;
  }

  /* Lists */
  .prose ul {
    list-style-type: '→ ';
    padding-left: 1.5rem;
    color: var(--prose-text-primary);
  }
  .prose ul li::marker {
    color: var(--prose-accent-primary);
  }
  .prose ul li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  /* Notes & Highlights */
  .prose .italic-note {
    font-style: italic;
    color: var(--prose-text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>