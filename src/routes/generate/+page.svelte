<!-- src/routes/generate/+page.svelte  ← FINAL POLISHED & CENTERED -->
<script>
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { onMount, tick } from 'svelte';
  import { base } from '$app/paths';
  import { createQR, appendQR, downloadQR, checkContrast } from '$lib/qrGenerator';

  let text = '';
  let size = 600;
  let res = 1080;
  let fgColor = '#000000';
  let bgColor = '#ffffff';
  let qrCode = null;
  let error = null;
  let loading = true;
  let contrastWarning = false;

  onMount(async () => {
    try {
      const p = $page.url.searchParams;
      text = decodeURIComponent(p.get('text') || '');
      if (!text) { goto(`${base}/`); return; }

      size = Math.max(100, Math.min(2000, parseInt(p.get('size') || '600', 10)));
      res = parseInt(p.get('res') || '1080', 10);
      fgColor = '#' + (p.get('fg') || '000000');
      bgColor = '#' + (p.get('bg') || 'ffffff');

      contrastWarning = checkContrast(fgColor, bgColor);

      qrCode = createQR(text, size, fgColor, bgColor);

    } catch (err) {
      error = 'Failed to generate QR code';
    } finally {
      loading = false;
      await tick();
      if (qrCode && !error) appendQR(qrCode, 'qrContainer');
    }
  });

  function handleDownload() {
    if (qrCode) downloadQR(qrCode, res);
  }

  function handleBack() { goto(`${base}/`); }
</script>

<svelte:head>
  <title>AxelBase – Eye-Style QR Code</title>
</svelte:head>

<div class="container py-5">
  <div class="row justify-content-center">
    <div class="col-lg-8 col-md-10 text-center">

      <h1 class="mb-5 display-5 fw-bold">Your Eye-Style QR Code</h1>

      {#if loading}
        <div class="my-5">
          <div class="spinner-border text-primary" style="width:4rem;height:4rem;" role="status">
            <span class="visually-hidden">Generating...</span>
          </div>
          <p class="mt-4 text-muted fs-5">Creating your masterpiece...</p>
        </div>

      {:else if error}
        <div class="alert alert-danger p-4">
          <h4>Oops!</h4>
          <p>{error}</p>
          <button class="btn btn-outline-danger" on:click={handleBack}>Back</button>
        </div>

      {:else}
        {#if contrastWarning}
          <div class="alert alert-warning d-inline-block mb-4 px-4 py-2">
            Warning: Low contrast may affect scanning reliability
          </div>
        {/if}

        <!-- PERFECT CENTERED CARD -->
        <div class="d-inline-block p-5 bg-white rounded-4 shadow-lg" style="background:{bgColor}!important;">
          <div 
            id="qrContainer"
            class="d-flex align-items-center justify-content-center"
            style="
              width:{size}px;
              height:{size}px;
              min-width:{size}px;
              min-height:{size}px;
            "
          ></div>
        </div>

        <div class="mt-5">
          <p class="text-muted lead mb-4">"{text}"</p>

          <div class="d-flex justify-content-center gap-4 flex-wrap">
            <button class="btn btn-primary btn-lg px-5 shadow-sm" on:click={handleDownload}>
              Download PNG ({res}×{res})
            </button>
            <button class="btn btn-outline-secondary btn-lg px-5" on:click={handleBack}>
              Create Another
            </button>
          </div>

          <p class="text-muted small mt-3">
            Saved as: <strong>AxelBase – Eye-Style QR Code X.png</strong>
          </p>
        </div>
      {/if}

    </div>
  </div>
</div>

<!-- REMOVED UNUSED CSS SELECTOR → zero warnings -->
<style>
  /* Canvas is now perfectly sized and centered by flexbox */
  /* No need for #qrContainer canvas override anymore */
</style>