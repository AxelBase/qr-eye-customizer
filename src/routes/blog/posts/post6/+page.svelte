<!-- src/routes/blog/posts/post6/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>From 300px Preview to 4K Print-Ready Export | AxelBase Blog</title>
  <meta name="description" content="Understanding the difference between display size and export resolution — and why your QR stays crisp at billboard scale." />
  <meta property="og:title" content="From 300px Preview to 4K Print-Ready Export | AxelBase Blog" />
  <meta property="og:description" content="Understanding the difference between display size and export resolution — and why your QR stays crisp at billboard scale." />
  <meta property="og:url" content="{base}/blog/posts/post6" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>From 300px Preview to 4K Print-Ready Export</p>
  </div>

  <article class="prose">
    <h1>From 300px Preview to 4K Print-Ready Export</h1>
    
    <p class="post-meta">Published: December 10, 2025</p>
    
    <p>One of the most common points of confusion with Eye-Style QR Codes is understanding the difference between preview size and export resolution. The size you see on screen during creation is just for comfortable viewing, while the download resolution determines the final quality for print or high-resolution displays.</p>
    
    <p>When you choose Small, Medium, or Large, you are setting the display size in the generator. This affects how big the QR appears while designing and previewing. A 600-pixel preview is perfect for most screens, providing clear visibility without overwhelming the interface.</p>
    
    <h2>Export Resolution Matters</h2>
    <p>The real power comes from the separate resolution setting: 720p, 1080p, or 4K. This controls the actual pixel dimensions of the downloaded file. A 4K export creates a QR code over 2000 pixels square, ideal for large posters, billboards, or vehicle wraps where viewers may scan from several meters away.</p>
    
    <p>Even if your preview was only 300 pixels, selecting 4K export generates a perfectly crisp, professional file. The Eye-Style generator renders every dot and eye marker at the full target resolution, ensuring no pixelation or blurring when scaled up.</p>
    
    <h2>Print Guidelines</h2>
    <p>For standard posters, 1080p is usually sufficient. For trade show banners or outdoor signage, choose 4K. The high error correction built into every Eye-Style QR means it remains scannable even when printed at massive sizes, as long as minimum dot size requirements are met.</p>
    
    <p>Printers recommend at least 300 DPI for sharp results. A 4K QR code printed at 18 inches provides over 400 DPI, far exceeding professional standards. This combination of high resolution and Level H error correction makes Eye-Style QR Codes the only choice for large-format marketing that demands both beauty and reliability.</p>
    
    <div class="text-center mt-5">
      <a href="{base}/" class="btn btn-primary btn-lg">Create Print-Ready QR</a>
    </div>
  </article>
</div>

<style>
  /* --- Copy this style block to other Prose pages (Privacy/Terms) --- */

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
  
  /* Regular Links (Anchor tags) within prose content */
  .prose a:not(.btn):not(.breadcrumbs a) {
    color: var(--prose-accent-primary); 
    text-decoration: underline;
    text-underline-offset: 3px;
    transition: color 0.2s;
  }
  .prose a:not(.btn):not(.breadcrumbs a):hover {
    color: var(--prose-accent-secondary);
  }

  .prose .post-meta {
    color: var(--prose-text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--prose-border-color);
    padding-bottom: 1rem;
  }
</style>