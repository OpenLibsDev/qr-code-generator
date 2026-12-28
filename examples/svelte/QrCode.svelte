<script>
  import QrCodeGenerator from "@openlibsdev/qr-code-generator";

  let { data = "https://openlibs.dev", color = "#0d6efd" } = $props();
  let box;
  let state = $derived(QrCodeGenerator.normalize({ data, dotsColor: color }));

  // draw the code again when the text or the color changes
  $effect(() => {
    const el = box;
    QrCodeGenerator.create(state).append(el);
    return () => el.replaceChildren();
  });

  async function download() {
    const blob = await QrCodeGenerator.toBlob(state, "svg");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "qr-code.svg";
    a.click();
    URL.revokeObjectURL(a.href);
  }
</script>

<div bind:this={box}></div>
<button onclick={download}>Download SVG</button>
