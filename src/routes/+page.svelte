<script>
  import { goto } from '$app/navigation';
  import { base } from '$app/paths';
  import { checkContrast } from '$lib/qrGenerator';
  import { fade, fly } from 'svelte/transition';

  let text = '';
  let sizePreset = 'medium';
  let size = 600;
  let resPreset = '1080p';
  let res = 1080;
  let fgColor = '#4A192C'; // Brand Violet
  let bgColor = '#ffffff';
  let submitError = null;
  let contrastWarning = false;

  const sizeOptions = { small: 300, medium: 600, large: 900 };
  const resOptions = { '720p': 720, '1080p': 1080, '4K': 2160 };

  function updateSize() { size = sizeOptions[sizePreset]; }
  function updateRes() { res = resOptions[resPreset]; }

  $: if (size < 100) size = 100;
  $: if (size > 2000) size = 2000;
  $: contrastWarning = fgColor && bgColor ? checkContrast(fgColor, bgColor) : false;

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) { submitError = 'Please enter some text'; return; }
    if (size < 100 || size > 2000) { submitError = 'Invalid size'; return; }

    const params = new URLSearchParams({
      text: encodeURIComponent(text.trim()),
      size: size.toString(),
      res: res.toString(),
      fg: fgColor.slice(1),
      bg: bgColor.slice(1)
    });
    goto(`${base}/generate?${params.toString()}`);
  }
</script>

<svelte:head>
  <title>AxelBase – Create Custom QR Codes</title>
</svelte:head>

<div class="container mt-4 mb-5">
  <div class="row justify-content-center">
    <div class="col-md-8 col-lg-7">
      
      <div class="text-center mb-4" in:fade={{ duration: 1000 }}>
        <h1 class="display-5 fw-bold mb-3" style="color: var(--brand-violet);">QR Eye-Shape Customizer</h1>
        <p class="lead text-muted">Turn boring squares into organic, bubbly art.</p>
      </div>

      <div class="glass-card p-4 p-md-5" in:fly={{ y: 50, duration: 800, delay: 200 }}>
        
        {#if submitError}
          <div class="alert alert-warning mb-4 rounded-4" transition:fade>{submitError}</div>
        {/if}

        <form on:submit={handleSubmit}>

          <div class="mb-4">
            <label for="textInput" class="form-label fw-bold ms-2">Content</label>
            <input 
              id="textInput"
              type="text"
              class="form-control form-control-lg"
              bind:value={text}
              placeholder="https://your-website.com"
              required
            />
          </div>

          <div class="row g-3 mb-4">
             <div class="col-md-6">
                <label for="sizePreset" class="form-label fw-bold ms-2">Display Size</label>
                <select id="sizePreset" class="form-select" bind:value={sizePreset} on:change={updateSize}>
                  <option value="small">Small (300px)</option>
                  <option value="medium">Medium (600px)</option>
                  <option value="large">Large (900px)</option>
                </select>
             </div>
             <div class="col-md-6">
                <label for="resPreset" class="form-label fw-bold ms-2">Download Quality</label>
                <select id="resPreset" class="form-select" bind:value={resPreset} on:change={updateRes}>
                  <option value="720p">720p (HD)</option>
                  <option value="1080p">1080p (FHD)</option>
                  <option value="4K">4K (Ultra)</option>
                </select>
             </div>
          </div>

<div class="glass p-3 rounded-4 mb-4">
  <fieldset>
    <legend class="form-label fw-bold mb-2">Color Scheme</legend>

    <div class="row g-3">
      <div class="col-6">
        <label for="fgColorPicker" class="text-muted small d-block mb-1">
          Foreground
        </label>
        <input
          id="fgColorPicker"
          type="color"
          class="form-control form-control-color w-100"
          bind:value={fgColor}
          aria-label="Foreground color"
        />
      </div>

      <div class="col-6">
        <label for="bgColorPicker" class="text-muted small d-block mb-1">
          Background
        </label>
        <input
          id="bgColorPicker"
          type="color"
          class="form-control form-control-color w-100"
          bind:value={bgColor}
          aria-label="Background color"
        />
      </div>
    </div>

    {#if contrastWarning}
      <div class="text-warning small mt-2" role="alert" aria-live="polite">
        <i class="bi bi-exclamation-triangle-fill"></i> 
        Warning: Low contrast detected — may reduce scannability
      </div>
    {/if}
  </fieldset>
</div>
          <button type="submit" class="btn btn-primary btn-lg w-100 py-3" disabled={!text.trim()}>
            Generate Magic QR
          </button>
        </form>
      </div>

    </div>
  </div>
</div>

<div class="container pb-5">
  
<!-- src/routes/+page.svelte – Updated sections (replace your current ones) -->

<!-- ABOUT SECTION -->
<section id="about" class="glass-card p-5 mb-5 text-center" in:fly={{ y: 50, duration: 800, delay: 400 }}>
  <h2 class="mb-4 display-5 fw-bold">About AxelBase</h2>
  <div class="lead text-muted" style="max-width: 800px; margin: 0 auto; line-height: 1.8; font-size: 1.15rem;">
    <p><strong>AxelBase</strong> is the world’s first Eye-Style QR Code generator — a complete reimagining of how QR codes should look, feel, and perform in 2025 and beyond.</p>

    <p>We rejected the cold, mechanical squares that have defined QR codes for decades. Instead, we built a system that uses <strong>circular alignment markers shaped like human eyes</strong> and <strong>dotted data modules</strong> to create QR codes that are not just functional — they’re beautiful, memorable, and instantly recognizable.</p>

    <p>Every Eye-Style QR Code uses <strong>Level H error correction</strong> (30% damage tolerance), meaning your code stays scannable even if scratched, partially covered, or creatively overlaid with a logo. The dotted pattern allows for soft, organic aesthetics while maintaining perfect readability across all devices — from budget phones to professional scanners.</p>

    <p>You control everything: display size, export resolution up to true 4K (2160×2160 px), foreground and background colors with real-time contrast warnings, and session-based file naming (<em>AxelBase – Eye-Style QR Code 1.png</em>). Nothing you create ever leaves your browser. No tracking. No data collection. No compromises.</p>

    <p>This isn’t just a prettier QR code — it’s a new medium for creative expression that finally respects both design and technology. Whether you’re a brand designer pushing visual identity, a marketer running outdoor campaigns, or someone sharing a link with style, AxelBase gives you the tools to stand out in a world full of forgettable squares.</p>

    <p>We believe technology should feel human. That’s why every scan of an Eye-Style QR Code is a moment of connection — not just a transaction.</p>

    <p class="mt-4 fst-italic text-primary">
      <strong>Create boldly. Scan beautifully.</strong> Welcome to the future of QR codes.
    </p>
  </div>
</section>

<!-- HOW TO USE SECTION -->
<section id="how-to" class="row g-5 mb-5">
  <div class="col-12 text-center mb-4">
    <h2 class="display-6 fw-bold">How to Create Your Eye-Style QR Code</h2>
    <p class="text-muted lead">Three simple steps. Zero accounts. Instant results.</p>
  </div>

  <div class="col-lg-4">
    <div class="glass-card p-5 h-100 text-center d-flex flex-column">
      <div class="step-circle mb-4 mx-auto">1</div>
      <h3 class="mb-3">Enter Your Content</h3>
      <p class="text-muted flex-grow-1">
        Paste any URL, text, contact info, WiFi credentials, or message. From <em>https://axelbase.com</em> to <em>“Happy Birthday Mom”</em> — anything works. The generator instantly validates and prepares your data with Level H error correction for maximum durability.
      </p>
    </div>
  </div>

  <div class="col-lg-4">
    <div class="glass-card p-5 h-100 text-center d-flex flex-column">
      <div class="step-circle mb-4 mx-auto">2</div>
      <h3 class="mb-3">Customize Appearance</h3>
      <p class="text-muted flex-grow-1">
        Choose from Small (300px), Medium (600px), or Large (900px) preview sizes. Pick your foreground and background colors with live contrast warnings. Select download resolution: 720p, 1080p, or true 4K for print. Watch your Eye-Style QR form in real time — perfectly centered, never cut off.
      </p>
    </div>
  </div>

  <div class="col-lg-4">
    <div class="glass-card p-5 h-100 text-center d-flex flex-column">
      <div class="step-circle mb-4 mx-auto">3</div>
      <h3 class="mb-3">Download & Use</h3>
      <p class="text-muted flex-grow-1">
        Click “Download PNG” and get a crisp, print-ready file named <em>AxelBase – Eye-Style QR Code 1.png</em> (incrementing per session). Use it on business cards, posters, packaging, digital screens, or anywhere. Your QR stays beautiful and scannable at any size — from phone screens to billboards.
      </p>
    </div>
  </div>
</section>

<!-- FAQ SECTION -->
<section id="faq" class="glass-card p-5">
  <h2 class="text-center mb-5 display-6 fw-bold">Frequently Asked Questions</h2>
  
  <div class="accordion accordion-flush" id="faqAccordion">
    <div class="accordion-item bg-transparent border-0 mb-3">
      <h3 class="accordion-header">
        <button class="accordion-button collapsed bg-glass shadow-sm fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
          Are Eye-Style QR Codes actually scannable?
        </button>
      </h3>
      <div id="q1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Yes — 100%. They use standard QR specifications with Level H error correction and have been tested on iPhone, Android, dedicated scanners, and professional systems. The circular alignment markers and dotted modules are fully compliant and often scan faster in challenging conditions.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0 mb-3">
      <h3 class="accordion-header">
        <button class="accordion-button collapsed bg-glass shadow-sm fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
          Can I use these commercially?
        </button>
      </h3>
      <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Absolutely. You have a perpetual, royalty-free license to use all generated QR codes for personal and commercial projects — no attribution required (though appreciated). Print them, sell them, brand them — they’re yours.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0 mb-3">
      <h3 class="accordion-header">
        <button class="accordion-button collapsed bg-glass shadow-sm fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
          Is my data private?
        </button>
      </h3>
      <div id="q3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Completely. Nothing you enter or generate ever leaves your browser. We collect zero data, use no analytics, and require no account. Your text, colors, and QR codes stay 100% on your device.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0 mb-3">
      <h3 class="accordion-header">
        <button class="accordion-button collapsed bg-glass shadow-sm fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q4">
          Why choose Eye-Style over regular QR codes?
        </button>
      </h3>
      <div id="q4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Because people notice them. Traditional black squares disappear into the background. Eye-Style QR Codes stand out with organic dots and human-like alignment markers. They get scanned more, remembered longer, and make your brand look premium — without sacrificing reliability.
        </div>
      </div>
    </div>

    <div class="accordion-item bg-transparent border-0">
      <h3 class="accordion-header">
        <button class="accordion-button collapsed bg-glass shadow-sm fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q5">
          Can I print these at large sizes?
        </button>
      </h3>
      <div id="q5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div class="accordion-body text-muted">
          Yes — up to true 4K (2160×2160 px). Perfect for posters, banners, vehicle wraps, and billboards. The combination of high-resolution export and Level H error correction ensures your QR remains scannable even when printed meters wide.
        </div>
      </div>
    </div>
  </div>
</section>

</div>

<style>
  .step-circle {
    width: 50px;
    height: 50px;
    background: var(--brand-violet);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    font-weight: bold;
    box-shadow: 0 5px 15px rgba(74, 25, 44, 0.3);
  }
  .accordion-button:not(.collapsed) {
    color: var(--brand-violet);
    box-shadow: inset 0 -1px 0 rgba(0,0,0,0.1);
  }
</style>