<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>404 – Page Not Found | AxelBase Eye-Style QR</title>
  <meta name="description" content="Oops! The page you're looking for doesn't exist. Return home to create beautiful eye-shaped QR codes." />
  <meta property="og:title" content="404 – Page Not Found | AxelBase" />
  <meta property="og:description" content="Oops! The page you're looking for doesn't exist. Return home to create beautiful eye-shaped QR codes." />
  <meta property="og:url" content="{base}/404" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5">
  <div class="row justify-content-center">
    <div class="col-lg-8 col-md-10 text-center">

      <div class="fade-in glass-card p-5">
        <h1 class="display-1 fw-bold mb-4" style="font-size: 6rem;">
          404
        </h1>

        <h2 class="mb-4">
          This page got lost in the scan
        </h2>

        <p class="lead text-muted mb-5" style="font-size: 1.3rem;">
          Don’t worry — your QR codes are still safe. The page you’re looking for doesn’t exist or has been moved.
        </p>

        <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center mb-5">
          <a href="{base}/" class="btn btn-primary btn-lg px-5 shadow-sm">
            Back to QR Creator
          </a>
          <a href="{base}/blog" class="btn btn-outline-secondary btn-lg px-5">
            Read the Blog
          </a>
        </div>

        <div class="row g-4 text-start mt-5">
          <div class="col-md-4">
            <h4>Quick Links</h4>
            <ul class="list-unstyled">
              <li><a href="{base}/">Create Eye-Style QR</a></li>
              <li><a href="{base}/blog">Blog & Insights</a></li>
              <li><a href="{base}/privacy">Privacy Policy</a></li>
              <li><a href="{base}/terms">Terms of Use</a></li>
            </ul>
          </div>
          <div class="col-md-8">
            <h4>Did you mean…?</h4>
            <p class="text-muted">
              Maybe you followed an old link? All Eye-Style QR creation happens on the homepage. 
              Every feature — colors, sizes, high-res export — is just one click away.
            </p>
          </div>
        </div>

        <p class="italic-note mt-5 text-muted">
          <strong>Keep creating beautiful, scannable art.</strong><br>
          That’s what AxelBase is all about.
        </p>
      </div>

    </div>
  </div>
</div>

<style>
  .fade-in {
    animation: fadeIn 0.8s ease-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .display-1 {
    font-weight: 900 !important;
    /* Use the global brand variables for the gradient */
    background: linear-gradient(135deg, var(--brand-accent), var(--brand-violet-light));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  h2, h4 {
    color: var(--text-main); /* Use theme main color */
    font-weight: 700;
  }

  ul a {
    color: var(--brand-violet); /* Use theme accent color */
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
  }
  ul a:hover {
    text-decoration: underline;
    color: var(--brand-violet-light);
  }
  
  .italic-note {
    font-style: italic;
    font-size: 1.1rem;
    line-height: 1.7;
  }
  
  @media (max-width: 576px) {
    .display-1 { font-size: 4.5rem !important; }
    h2 { font-size: 1.9rem !important; }
  }
</style>