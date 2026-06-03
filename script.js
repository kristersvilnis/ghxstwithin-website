const copyButtons = document.querySelectorAll("[data-copy]");

copyButtons.forEach((button) => {
  const status = button.querySelector(".copy-status");
  const defaultText = status?.textContent ?? "";

  button.addEventListener("click", async () => {
    const text = button.dataset.copy;
    let copied = false;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const input = document.createElement("input");
      input.value = text;
      input.setAttribute("readonly", "");
      input.className = "clipboard-helper";
      document.body.append(input);
      input.select();

      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }

      input.remove();
    }

    if (copied) {
      if (status) {
        status.textContent = "copied";
      }
    } else {
      if (status) {
        status.textContent = text;
      }
    }

    window.setTimeout(() => {
      if (status) {
        status.textContent = defaultText;
      }
    }, 1800);
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
const photoTiles = document.querySelectorAll(".photo-tile");

photoTiles.forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");

    if (!lightbox || !lightboxImage || !image) {
      return;
    }

    lightboxImage.src = image.dataset.full || image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    lightboxClose?.focus();
  });
});

const closeLightbox = () => {
  if (!lightbox || !lightboxImage) {
    return;
  }

  lightbox.hidden = true;
  lightboxImage.src = "";
  lightboxImage.alt = "";
};

lightboxClose?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});
