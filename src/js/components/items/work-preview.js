import LenisScroll from "../../class/Lenis.js";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function iconButton(className, icon, label) {
  const button = element("button", className);
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.title = label;
  const pictogram = element("i", icon);
  pictogram.setAttribute("aria-hidden", "true");
  button.append(pictogram);
  return button;
}

// One dialog for all cards. The browser handles modal focus containment and Escape.
export default class WorkPreview {
  constructor() {
    this.dialog = element("dialog", "modal modal-wider work-preview");
    this.dialog.id = "work-preview";
    this.dialog.setAttribute("aria-labelledby", "work-preview-title");
    this.dialog.setAttribute("data-lenis-prevent", "");

    const panel = element("div", "modal-dialog");
    const content = element("div", "modal-content");
    const header = element("div", "modal-header");
    this.title = element("h2", "modal-title");
    this.title.id = "work-preview-title";
    this.closeButton = iconButton("btn btn-close btn-icon", "fa-solid fa-xmark", "Закрыть предпросмотр");
    this.closeButton.autofocus = true;
    header.append(this.title, this.closeButton);

    const gallery = element("div", "work-gallery");
    gallery.setAttribute("role", "group");
    gallery.setAttribute("aria-label", "Галерея проекта");
    this.stage = element("div", "work-gallery-stage");
    this.stage.id = "work-gallery-stage";
    this.previous = iconButton("btn btn-icon work-gallery-arrow", "fa-solid fa-chevron-left", "Предыдущее изображение");
    this.next = iconButton("btn btn-icon work-gallery-arrow", "fa-solid fa-chevron-right", "Следующее изображение");
    this.pagination = element("div", "pagination work-gallery-pagination");
    this.pagination.setAttribute("role", "group");
    this.pagination.setAttribute("aria-label", "Выбор изображения");
    this.status = element("span", "work-gallery-status");
    this.status.setAttribute("role", "status");
    this.status.setAttribute("aria-atomic", "true");
    this.navigation = element("div", "navigation work-gallery-navigation");
    this.navigation.append(this.previous, this.pagination, this.next);
    gallery.append(this.stage, this.navigation, this.status);

    this.body = element("div", "modal-body work-preview-body");
    this.footer = element("div", "modal-footer work-preview-footer");
    content.append(header, gallery, this.body, this.footer);
    panel.append(content);
    this.dialog.append(panel);
    document.body.append(this.dialog);

    const resizePagination = () => {
      if (this.dialog.open) this.updatePagination();
    };
    if (typeof ResizeObserver === "function") {
      this.paginationObserver = new ResizeObserver(resizePagination);
      this.paginationObserver.observe(this.pagination);
    } else {
      window.addEventListener("resize", resizePagination);
    }

    this.closeButton.addEventListener("click", () => this.dialog.close());
    // Close only when both the press and click occur on the overlay.
    this.dialog.addEventListener("pointerdown", (event) => { this.backdropPressed = event.target === this.dialog; });
    this.dialog.addEventListener("click", (event) => {
      if (this.backdropPressed && event.target === this.dialog) this.dialog.close();
      this.backdropPressed = false;
    });
    this.dialog.addEventListener("close", () => this.cleanup());
    this.previous.addEventListener("click", () => this.showSlide(this.index - 1));
    this.next.addEventListener("click", () => this.showSlide(this.index + 1));
    this.dialog.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || this.images.length < 2) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        this.showSlide(this.index + (event.key === "ArrowLeft" ? -1 : 1));
      }
    });
  }

  static technologies(stacks) {
    const list = element("ul", "technology-list card-technologies");
    list.setAttribute("aria-label", "Технологии проекта");
    list.setAttribute("role", "list");
    stacks.forEach((stack) => list.append(element("li", "badge technology-tag", stack)));
    return list;
  }

  static link(url, icon, label, text) {
    const link = element("a", `btn btn-icon ${text ? "work-preview-link" : "card-external-link"}`);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = `${label} (в новой вкладке)`;
    link.setAttribute("aria-label", link.title);
    const pictogram = element("i", icon);
    pictogram.setAttribute("aria-hidden", "true");
    link.append(pictogram);
    if (text) link.append(element("span", "", text));
    return link;
  }

  open(item, trigger) {
    if (this.dialog.open) return;
    this.item = item;
    this.trigger = trigger;
    this.backdropPressed = false;
    this.title.textContent = item.title;
    // Use the provided gallery in its original order, or the cover if there is none.
    this.images = [...new Set((item.gallery?.length ? item.gallery : [item.image]).filter(Boolean))];
    this.body.replaceChildren();
    this.footer.replaceChildren();
    if (item.category) this.body.append(element("span", "badge badge-primary card-category w-fit", item.category));
    this.body.append(element("p", "work-preview-brief", item.brief));

    // Description strings in the dataset contain paragraphs or plain text.
    // Parse in an inert document and copy text only, never inject dataset HTML.
    const description = new DOMParser().parseFromString(item.description || "", "text/html");
    description.querySelectorAll("script, style").forEach((node) => node.remove());
    const paragraphs = [...description.body.childNodes]
      .map((node) => node.textContent.trim()).filter(Boolean);
    const normalize = (text) => text.replace(/\s+/g, " ").trim();
    const details = paragraphs.filter((text) => normalize(text) !== normalize(item.brief || ""));
    if (details.length) {
      const section = element("div", "work-preview-description");
      section.append(element("h3", "work-preview-subtitle", "О проекте"));
      details.forEach((text) => section.append(element("p", "", text)));
      this.body.append(section);
    }
    if (item.stacks?.length) {
      this.body.append(element("h3", "work-preview-subtitle", "Технологии"), WorkPreview.technologies(item.stacks));
    }
    if (item.link) this.footer.append(WorkPreview.link(item.link, "fa-solid fa-link", `Сайт проекта «${item.title}»`, "Открыть сайт"));
    if (item.layout) this.footer.append(WorkPreview.link(item.layout, "fa-brands fa-figma", `Макет проекта «${item.title}» в Figma`, "Макет в Figma"));

    this.pagination.replaceChildren();
    this.dots = this.images.map((_, index) => {
      const dot = element("button", "btn work-gallery-page", String(index + 1));
      dot.type = "button";
      dot.setAttribute("aria-label", `Изображение ${index + 1} из ${this.images.length}`);
      dot.setAttribute("aria-controls", this.stage.id);
      dot.addEventListener("click", () => this.showSlide(index));
      this.pagination.append(dot);
      return dot;
    });
    this.navigation.hidden = this.images.length < 2;
    this.showSlide(0);
    this.dialog.showModal();
    this.dialog.classList.add("show");
    this.updatePagination();
    this.resumeLenis = !LenisScroll.lenis.isStopped;
    LenisScroll.stop();
    document.documentElement.classList.add("work-preview-open");
    this.dialog.scrollTop = 0;
    this.closeButton.focus({ preventScroll: true });
  }

  showSlide(index) {
    if (!this.images.length) {
      this.stage.replaceChildren(element("p", "work-gallery-error", "Нет изображений для просмотра."));
      this.status.textContent = "";
      return;
    }
    this.index = (index + this.images.length) % this.images.length;
    const image = element("img", "work-gallery-image");
    image.alt = `Проект «${this.item.title}» — изображение ${this.index + 1} из ${this.images.length}`;
    image.decoding = "async";
    image.addEventListener("error", () => {
      if (image.parentNode === this.stage) this.stage.replaceChildren(element("p", "work-gallery-error", "Не удалось загрузить изображение."));
    }, { once: true });
    this.stage.replaceChildren(image);
    image.src = this.images[this.index];
    this.status.textContent = `Изображение ${this.index + 1} из ${this.images.length}`;
    this.updatePagination();
  }

  // Show as many numbered buttons as fit; center the active one where possible.
  // Read actual available width, not the viewport, so a resized modal works too.
  updatePagination() {
    if (!this.dots?.length) return;
    const styles = getComputedStyle(this.pagination);
    const size = parseFloat(styles.getPropertyValue("--gallery-page-size")) || 40;
    const gap = parseFloat(styles.columnGap) || 0;
    const width = this.pagination.clientWidth;
    const count = this.dots.length;
    const capacity = Math.max(1, Math.min(count, Math.floor((width + gap) / (size + gap))));
    const start = Math.max(0, Math.min(this.index - Math.floor(capacity / 2), count - capacity));
    const end = start + capacity;
    const focused = document.activeElement;
    let moveFocus = false;

    this.dots.forEach((dot, i) => {
      const active = i === this.index;
      const visible = i >= start && i < end;
      if (!visible && dot === focused) moveFocus = true;
      dot.hidden = !visible;
      dot.classList.toggle("active", active);
      // A subdued edge indicates that there are more images outside the window.
      dot.classList.toggle("is-edge", !active && visible && (
        (i === start && start > 0) || (i === end - 1 && end < count)
      ));
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    if (moveFocus) this.dots[this.index].focus({ preventScroll: true });
  }

  cleanup() {
    if (this.dialog.open) return;
    this.dialog.classList.remove("show");
    document.documentElement.classList.remove("work-preview-open");
    if (this.resumeLenis) LenisScroll.start();
    this.stage.replaceChildren();
    this.trigger?.focus({ preventScroll: true });
    this.trigger = null;
  }
}
