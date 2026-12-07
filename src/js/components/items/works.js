import projects from "../../../json/items/works.json";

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

    const imageBox = element("div", "card-image rounded");
    const image = element("img");
    image.src = item.image;
    image.alt = `Скриншот проекта «${item.title}»`;
    image.loading = "lazy";
    image.decoding = "async";
    imageBox.append(image);

    const body = element("div", "card-body");
    body.append(element("p", "", item.brief));
    if (item.category) {
      body.append(element("span", "badge badge-primary fs-5 mt-10", item.category));
    }
    if (item.stacks?.length) {
      const stackList = element("ul", "technology-list card-technologies mt-auto");
      stackList.setAttribute("aria-label", "Технологии проекта");
      stackList.setAttribute("role", "list");
      item.stacks.forEach((stack) => stackList.append(element("li", "badge badge-red fs-5", stack)));
      body.append(stackList);
    }

    content.append(title, imageBox, body);
    if (item.link || item.layout) {
      const footer = element("div", "card-footer");
      if (item.link) footer.append(this.link(item.link, "btn-blue", "fa-solid fa-link", `Сайт проекта «${item.title}»`));
      if (item.layout) footer.append(this.link(item.layout, "btn-purple", "fa-brands fa-figma", `Макет проекта «${item.title}» в Figma`));
      content.append(footer);
    }
    card.append(content);
    row.append(card);
    return row;
  }

  link(url, theme, icon, label) {
    const link = element("a", `btn ${theme} btn-icon btn-sm w-100`);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = `${label} (в новой вкладке)`;
    link.setAttribute("aria-label", link.title);
    const pictogram = element("i", icon);
    pictogram.setAttribute("aria-hidden", "true");
    link.append(pictogram);
    return link;
  }
}

export default Items;
