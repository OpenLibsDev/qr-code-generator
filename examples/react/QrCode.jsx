import { useEffect, useRef } from "react";
import QrCodeGenerator from "@openlibsdev/qr-code-generator";

export default function QrCode({ data = "https://openlibs.dev", color = "#0d6efd" }) {
  const box = useRef(null);

  // draw the code again when the text or the color changes
  useEffect(() => {
    const el = box.current;
    const state = QrCodeGenerator.normalize({ data, dotsColor: color });
    QrCodeGenerator.create(state).append(el);
    return () => el.replaceChildren();
  }, [data, color]);

  async function download() {
    const state = QrCodeGenerator.normalize({ data, dotsColor: color });
    const blob = await QrCodeGenerator.toBlob(state, "svg");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "qr-code.svg";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <>
      <div ref={box} />
      <button onClick={download}>Download SVG</button>
    </>
  );
}
