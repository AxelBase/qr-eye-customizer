<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms & Conditions | AxelBase – Eye-Style QR Customizer</title>
  <meta name="description" content="Terms of use for the free Eye-Style QR Customizer — no account required, no limits on personal or commercial use." />
  <meta property="og:title" content="Terms & Conditions | AxelBase – Eye-Style QR Customizer" />
  <meta property="og:description" content="Terms of use for the free Eye-Style QR Customizer — no account required, no limits on personal or commercial use." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container post-layout" style="animation: fadeIn 0.8s ease-out;">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms & Conditions</p>
  </div>

  <article class="prose glass-card p-4 p-md-5">
    <h1>Terms & Conditions</h1>
    <p class="post-meta">Effective Date: December 10, 2025</p>

    <p>By using the <strong>AxelBase Eye-Style QR Customizer</strong> (“the Service”), you agree to these Terms. The Service is provided free of charge for both personal and commercial use.</p>

    <h2>License to Use</h2>
    <p>You are granted a <strong>worldwide, royalty-free, perpetual license</strong> to use, download, print, and distribute any QR codes generated with this tool for any lawful purpose, including commercial projects, marketing, and branding.</p>

    <h2>No Warranty</h2>
    <p>The Service is provided <strong>“as is”</strong> without any warranties. While we strive for accuracy and scannability, we do not guarantee that every generated QR code will scan perfectly on every device under all conditions. You are responsible for testing QR codes before final use in critical applications.</p>

    <h2>Acceptable Use</h2>
    <p>You agree not to:</p>
    <ul>
      <li>Use the Service to generate QR codes containing illegal, harmful, or deceptive content</li>
      <li>Attempt to overload, hack, or interfere with the Service</li>
      <li>Remove or obscure the “AxelBase” branding from downloaded files (optional courtesy)</li>
    </ul>

    <h2>Intellectual Property</h2>
    <p>The Eye-Style QR design concept, dotted module rendering, and overall user interface are <strong>© AxelBase 2025</strong>. The underlying QR code data belongs to you. You may freely use generated images without attribution, though credit is appreciated.</p>

    <h2>Limitation of Liability</h2>
    <p>AxelBase shall not be liable for any indirect, incidental, or consequential damages arising from use of the Service. Maximum liability shall not exceed $1 USD.</p>

    <h2>Changes to Terms</h2>
    <p>We may update these Terms at any time. Continued use after changes constitutes acceptance of the new terms.</p>

    <p class="italic-note"><strong>Use freely. Create boldly.</strong> That’s all we ask.</p>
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
  .prose h1, .prose h2 {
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