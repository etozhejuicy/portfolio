import projects from "../../../json/items/works.json";
import WorkPreview from "./work-preview.js";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

class Items {
  constructor(limit = null) {
    this.list = document.querySelector('[items-list="works"]');
    if (!this.list) return;

    this.preview = new WorkPreview();
    this.items = [...projects].sort((a, b) => Number(b.rate) - Number(a.rate));
    this.elems = limit === null ? this.items : this.items.slice(0, limit);
    this.heading = this.list.dataset.headingLevel === "3" ? "h3" : "h2";
    this.list.replaceChildren(...this.elems.map((item, index) => this.render(item, index)));
  }

  render(item, index) {
    const row = element("li", "work-list-item");
    const card = element("article", "card card-work");
    const content = element("div", "card-content wow fadeIn");
    const title = element(this.heading, "card-title", item.title);
    title.id = `work-title-${index + 1}`;
    card.setAttribute("aria-labelledby", title.id);

    const imageBox = element("div", "card-image");
    const image = element("img");
    image.src = item.image;
    image.alt = `Скриншот проекта «${item.title}»`;
    image.loading = "lazy";
    image.decoding = "async";
    imageBox.append(image);
    if (item.gallery?.length > 1) {
      const count = element("span", "badge card-gallery-count", `${item.gallery.length} фото`);
      imageBox.append(count);
    }

    const body = element("div", "card-body");
    if (item.category) body.append(element("span", "badge badge-primary card-category w-fit", item.category));
    body.append(title, element("p", "card-description", item.brief));
    if (item.stacks?.length) body.append(WorkPreview.technologies(item.stacks));

    const footer = element("div", "card-footer");
    const preview = element("button", "btn btn-primary card-preview-button", "Подробнее");
    preview.type = "button";
    preview.setAttribute("aria-haspopup", "dialog");
    preview.setAttribute("aria-controls", this.preview.dialog.id);
    preview.setAttribute("aria-label", `Подробнее о проекте «${item.title}»`);
    const arrow = element("i", "fa-solid fa-arrow-right");
    arrow.setAttribute("aria-hidden", "true");
    preview.append(arrow);
    preview.addEventListener("click", () => this.preview.open(item, preview));
    footer.append(preview);
    if (item.link) footer.append(WorkPreview.link(item.link, "fa-solid fa-link", `Сайт проекта «${item.title}»`));
    if (item.layout) footer.append(WorkPreview.link(item.layout, "fa-brands fa-figma", `Макет проекта «${item.title}» в Figma`));

    // The entire card is clickable, but the explicit button provides native keyboard access.
    // Links keep their own behavior; selecting text must not open the preview.
    card.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.target.closest("a, button, input, select, textarea, label, [contenteditable]")) return;
      const selection = window.getSelection();
      if (selection && !selection.isCollapsed && card.contains(selection.anchorNode)) return;
      this.preview.open(item, preview);
    });
    content.append(imageBox, body, footer);
    card.append(content);
    row.append(card);
    return row;
  }
}

export default Items;
