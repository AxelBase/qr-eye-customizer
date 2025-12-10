<!-- src/routes/blog/posts/post5/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Color Contrast & Scannability Best Practices | AxelBase Blog</title>
  <meta name="description" content="Real-world guidelines for choosing foreground/background colors that preserve both beauty and reliable scanning in all lighting conditions." />
  <meta property="og:title" content="Color Contrast & Scannability Best Practices | AxelBase Blog" />
  <meta property="og:description" content="Real-world guidelines for choosing foreground/background colors that preserve both beauty and reliable scanning in all lighting conditions." />
  <meta property="og:url" content="{base}/blog/posts/post5" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Color Contrast & Scannability Best Practices</p>
  </div>

  <article class="prose">
    <h1>Color Contrast & Scannability Best Practices</h1>
    
    <p class="post-meta">Published: December 10, 2025</p>
    
    <p>Color is one of the most powerful tools in Eye-Style QR design, but it must be used carefully to maintain scannability. While the temptation is strong to match brand colors exactly, poor contrast can render even the most beautiful QR code unreadable. Fortunately, with smart choices, you can achieve stunning visuals that work perfectly every time.</p>
    
    <p>The key principle is simple: maintain strong contrast between foreground dots and background. Dark dots on light backgrounds or light dots on dark backgrounds almost always scan reliably. The human eye and camera sensors both depend on clear separation to detect the pattern accurately.</p>
    
    <h2>Recommended Color Combinations</h2>
    <p>Classic black on white remains the gold standard for maximum reliability across all devices and lighting conditions. Navy blue, deep purple, or forest green on white also perform excellently while adding personality. For inverted designs, white or light cyan dots on black or dark navy backgrounds are highly effective.</p>
    
    <p>Avoid light-on-light combinations such as yellow on white, pastel pink on beige, or light gray on silver. These may look elegant but often fail under fluorescent lighting or on older phone cameras. The same applies to red-on-orange or similar warm tone pairings.</p>
    
    <h2>Testing Your Colors</h2>
    <p>Always test your final design with multiple devices in different lighting environments. What looks perfect on a high-end monitor may disappear under office lights. The built-in contrast warning in the Eye-Style generator helps catch issues early, but real-world testing confirms success.</p>
    
    <p>For print materials, consider how ink absorption affects color. Metallic or fluorescent backgrounds can confuse scanners even with good contrast. Stick to matte finishes and standard CMYK colors for predictable results.</p>
    
    <p>With thoughtful color selection, Eye-Style QR Codes become powerful brand assets that reinforce visual identity while functioning flawlessly. The combination of artistic expression and technical precision is what makes this technology truly revolutionary.</p>
    
    <div class="text-center mt-5">
      <a href="{base}/" class="btn btn-primary btn-lg">Design with Perfect Contrast</a>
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