// Copy-paste tools: scripts you paste into the browser console (F12 → Console).
// To add one, copy the block below and paste the script between the backticks.
// Inside the backticks, write \` for a backtick and \${ for "${".

export interface ConsoleTool {
  name: string;
  description: string;
  code: string;
}

export const consoleTools: ConsoleTool[] = [
  {
    name: "Image Changer 🖼️",
    description: "Vaihda minkä tahansa sivun kuvat omiin kuviisi. Vaihdos näkyy vain sinulle, ja sivun päivitys palauttaa kaiken.",
    code: `(() => {
    // Remove previous instance
    if (window.imageChangerCleanup) {
        window.imageChangerCleanup();
    }

    let active = true;
    let selected = null;
    let highlighted = null;

    const style = document.createElement("style");
    style.textContent = \`
        .__imgchanger_hover {
            outline: 4px solid #00e5ff !important;
            outline-offset: 2px !important;
            cursor: crosshair !important;
        }
    \`;
    document.head.appendChild(style);

    const picker = document.createElement("input");
    picker.type = "file";
    picker.accept = "image/*";
    picker.style.display = "none";
    document.body.appendChild(picker);

    const isImage = el =>
        el instanceof HTMLImageElement ||
        el instanceof HTMLVideoElement ||
        getComputedStyle(el).backgroundImage !== "none";

    function findTarget(el) {
        while (el && el !== document.body) {
            if (isImage(el)) return el;
            el = el.parentElement;
        }
        return null;
    }

    function onMove(e) {
        if (!active) return;

        const target = findTarget(e.target);

        if (highlighted !== target) {
            highlighted?.classList.remove("__imgchanger_hover");
            highlighted = target;

            highlighted?.classList.add("__imgchanger_hover");
        }
    }

    function onClick(e) {
        if (!active) return;

        const target = findTarget(e.target);
        if (!target) return;

        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        selected = target;
        active = false;

        highlighted?.classList.remove("__imgchanger_hover");
        highlighted = null;

        picker.click();
    }

    picker.addEventListener("change", () => {
        const file = picker.files?.[0];

        if (!file || !selected) {
            active = true;
            return;
        }

        const url = URL.createObjectURL(file);

        if (selected instanceof HTMLImageElement) {
            selected.src = url;
            selected.srcset = "";
        } else if (selected instanceof HTMLVideoElement) {
            selected.poster = url;
        } else {
            selected.style.setProperty(
                "background-image",
                \`url("\${url}")\`,
                "important"
            );
        }

        selected = null;
        picker.value = "";
        active = true;

        console.log("Image successfully replaced!");
        console.log("Click another image to replace it.");
    });

    function cleanup() {
        document.removeEventListener("mousemove", onMove, true);
        document.removeEventListener("click", onClick, true);
        highlighted?.classList.remove("__imgchanger_hover");
        style.remove();
        picker.remove();
        delete window.imageChangerCleanup;
    }

    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("click", onClick, true);

    window.imageChangerCleanup = cleanup;

    console.log("🖼️ Image Changer activated!");
    console.log("Hover over an image and click it to replace it.");
    console.log("Run imageChangerCleanup() to stop.");
})();
`,
  },
];
