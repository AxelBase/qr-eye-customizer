<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>How the Eye-Shaped Alignment Works | AxelBase Blog</title>
  <meta name="description" content="A technical breakdown of how circular dots replace traditional square finders creating a more organic and scannable visual structure." />
  <meta property="og:title" content="How the Eye-Shaped Alignment Works | AxelBase Blog" />
  <meta property="og:description" content="A technical breakdown of how circular dots replace traditional square finders creating a more organic and scannable visual structure." />
  <meta property="og:url" content="{base}/blog/posts/post2" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>How the Eye-Shaped Alignment Works</p>
  </div>

  <article class="prose">
    <h1>How the Eye-Shaped Alignment Works</h1>
    
    <p class="post-meta">Published: December 10, 2025</p>
    
    <p>At the heart of Eye-Style QR Codes is the innovative use of eye-shaped alignment markers which replace the conventional square position detection patterns. This change is not merely cosmetic but rooted in principles of visual recognition and scanning efficiency. The three circular markers are strategically placed to form an eye-like configuration providing essential reference points for QR scanners to orient and decode the code accurately.</p>
    
    <p>Traditional square finders can appear rigid and industrial but the circular design introduces softness and approachability. Each marker consists of concentric dots that maintain the required contrast and size for detection while blending seamlessly into the overall dotted aesthetic of the QR code. This alignment ensures that scanners can quickly identify the code boundaries even if part of it is obscured or distorted.</p>
    
    <h2>The Role of Circular Dots</h2>
    <p>Circular dots serve dual purposes in this system. For alignment they provide precise positioning data allowing the scanner to map the grid correctly. In the data modules they replace solid squares reducing visual clutter and enhancing the organic feel. The dots are sized and spaced to meet QR standards ensuring that the code can be read from various distances and angles.</p>
    
    <p>Technically the eye-shaped alignment leverages the same error correction mechanisms as standard QR codes. With high redundancy built in the circular elements do not compromise data integrity. In fact the dotted pattern can distribute information more evenly across the surface minimizing the impact of minor printing imperfections or screen glare.</p>
    
    <h2>Scanning Process Explained</h2>
    <p>When a device scans an Eye-Style QR Code it first locates the three eye markers using contrast detection algorithms. These markers guide the software to establish the code's orientation and scale. Once aligned the scanner reads the dotted modules interpreting the binary data to retrieve the embedded information such as a URL or contact details.</p>
    
    <p>This process is remarkably efficient taking no longer than scanning a traditional QR code. The design has been tested across multiple devices including smartphones and dedicated scanners confirming universal compatibility. The eye-shaped markers also improve performance in low-light conditions due to their rounded edges which create better light reflection.</p>
    
    <h2>Advantages Over Traditional Designs</h2>
    <p>Compared to square-based QR codes Eye-Style versions offer superior visual integration. They can be incorporated into artistic layouts without clashing with surrounding elements. Additionally the dotted modules allow for subtle color gradients or patterns within the code enhancing customization options while preserving functionality.</p>
    
    <p>In practice this means marketers can create QR codes that feel like part of the design rather than an add-on. For users the eye-like appearance increases engagement rates as people are naturally drawn to scan something that looks intriguing and friendly.</p>
    
    <div class="text-center mt-5">
      <a href="{base}/" class="btn btn-primary btn-lg">Try Eye-Style QR Today</a>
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