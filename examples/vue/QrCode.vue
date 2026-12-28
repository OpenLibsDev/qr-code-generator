<script setup>
import { onMounted, ref, watch } from "vue";
import QrCodeGenerator from "@openlibsdev/qr-code-generator";

const props = defineProps({ data: { type: String, default: "https://openlibs.dev" }, color: { type: String, default: "#0d6efd" } });
const box = ref(null);
const state = () => QrCodeGenerator.normalize({ data: props.data, dotsColor: props.color });

// draw the code again when the text or the color changes
onMounted(() => watch(state, (s, _, onCleanup) => {
  const el = box.value;
  QrCodeGenerator.create(s).append(el);
  onCleanup(() => el.replaceChildren());
}, { immediate: true }));

async function download() {
  const blob = await QrCodeGenerator.toBlob(state(), "svg");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "qr-code.svg";
  a.click();
  URL.revokeObjectURL(a.href);
}
</script>

<template>
  <div ref="box" />
  <button @click="download">Download SVG</button>
</template>
