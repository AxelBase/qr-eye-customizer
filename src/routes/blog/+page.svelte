<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    { 
      href: '/blog/posts/post1', 
      title: 'Introducing Eye-Style QR Codes',
      description: 'Discover the new standard in artistic QR design — where functionality meets human-like visual appeal with dotted patterns and eye-shaped alignment markers.' 
    },
    { 
      href: '/blog/posts/post2', 
      title: 'How the Eye-Shaped Alignment Works', 
      description: 'A technical breakdown of how circular dots replace traditional square finders, creating a more organic and scannable visual structure.' 
    },
    { 
      href: '/blog/posts/post3', 
      title: 'Dotted Data Modules: Beauty Meets Reliability', 
      description: 'Learn why using circular dots instead of solid squares improves both aesthetics and scan performance across devices.' 
    },
    { 
      href: '/blog/posts/post4', 
      title: 'High Error Correction with Artistic Freedom', 
      description: 'How Level H error correction enables complex visual styling while maintaining 30% damage tolerance and perfect readability.' 
    },
    { 
      href: '/blog/posts/post5', 
      title: 'Color Contrast & Scannability Best Practices', 
      description: 'Real-world guidelines for choosing foreground/background colors that preserve both beauty and reliable scanning in all lighting conditions.' 
    },
    { 
      href: '/blog/posts/post6', 
      title: 'From 300px Preview to 4K Print-Ready Export', 
      description: 'Understanding the difference between display size and export resolution — and why your QR stays crisp at billboard scale.' 
    },
    { 
      href: '/blog/posts/post7', 
      title: 'Branding QR Codes That People Actually Notice', 
      description: 'Case studies and techniques for creating memorable, on-brand QR codes that stand out without sacrificing functionality.' 
    }
  ];
</script>

<svelte:head>
  <title>Blog | AxelBase – Eye-Style QR Insights</title>
  <meta name="description" content="Deep dives into eye-shaped QR code technology, design principles, scannability science, and creative branding applications." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1>Eye-Style QR Blog</h1>
    <p class="subtitle">
      Technical insights, design philosophy, and creative applications of the world’s first eye-shaped dotted QR code generator — 
      proudly built and maintained by <strong>AxelBase</strong>.
    </p>
  </header>
  
  <div class="posts-grid fade-in-cascade">
    {#each posts as post}
      <a href="{base}{post.href}" class="post-card glass-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  /* Blog Index Theme Variables */
  :root {
    --blog-accent-gradient: linear-gradient(135deg, var(--brand-accent), var(--brand-violet-light));
    --blog-header-color: var(--text-main);
  }
  
  /* FIX: Wrap the external selector in :global() to satisfy Svelte and remove the warning */
  :global([data-bs-theme="dark"] .subtitle) {
    color: var(--text-muted) !important;
  }
  
  .blog-index {
    padding: 3rem 1rem;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .blog-header {
    text-align: center;
    margin-bottom: 4rem;
    padding-bottom: 2rem;
    border-bottom: 2px solid var(--glass-border); /* Theme aware border */
  }
  
  .blog-header h1 {
    font-size: 3rem;
    font-weight: 800;
    /* Apply gradient using brand variables */
    background: var(--blog-accent-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
  }
  
  .subtitle {
    font-size: 1.25rem;
    color: var(--text-muted); /* Use theme variable */
    max-width: 800px;
    margin: 0 auto;
    line-height: 1.8;
  }
  
  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
  }
  
  /* Removed dynamic delays from loop and applied to the card */
  .post-card {
    /* Uses .glass-card from app.css for glassmorphism and hover effect */
    border-radius: var(--radius-lg);
    overflow: hidden;
    text-decoration: none;
    height: 100%;
    display: flex;
    flex-direction: column;
    /* Removed animation property from here to allow cascade below */
    transition: all 0.3s ease;
  }

  /* Cascade Fade-In Effect */
  .fade-in-cascade .post-card {
    opacity: 0;
    transform: translateY(30px);
    animation: fadeIn 0.5s ease-out; 
    animation-fill-mode: both;
  }
  
  /* Apply delays for a cascade fade-in effect */
  .fade-in-cascade .post-card:nth-child(1) { animation-delay: 0.1s; }
  .fade-in-cascade .post-card:nth-child(2) { animation-delay: 0.2s; }
  .fade-in-cascade .post-card:nth-child(3) { animation-delay: 0.3s; }
  .fade-in-cascade .post-card:nth-child(4) { animation-delay: 0.4s; }
  .fade-in-cascade .post-card:nth-child(5) { animation-delay: 0.5s; }
  .fade-in-cascade .post-card:nth-child(6) { animation-delay: 0.6s; }
  .fade-in-cascade .post-card:nth-child(7) { animation-delay: 0.7s; }

  @keyframes fadeIn {
    to { opacity: 1; transform: translateY(0); }
  }

  .card-body {
    padding: 1.8rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }
  
  .post-title {
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--text-main); /* Use theme variable */
    margin-bottom: 0.8rem;
    line-height: 1.3;
    transition: color 0.3s ease;
  }

  .post-card:hover .post-title {
    color: var(--brand-violet); /* Accent color on hover */
  }
  
  .post-description {
    color: var(--text-muted); /* Use theme variable */
    line-height: 1.6;
    flex-grow: 1;
    margin-bottom: 1.2rem;
  }
  
  .read-more {
    color: var(--brand-violet); /* Use accent color */
    font-weight: 700;
    font-size: 1.05rem;
    align-self: flex-start;
    transition: transform 0.3s ease;
  }
  
  .post-card:hover .read-more {
    transform: translateX(8px);
    color: var(--brand-violet-light);
  }
</style>