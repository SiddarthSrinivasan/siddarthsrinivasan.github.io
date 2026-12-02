const byId = (id) => document.getElementById(id);

function element(tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function icon(name) {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  const shape = document.createElementNS(namespace, "use");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  shape.setAttribute("href", "./icons.svg#" + name);
  svg.append(shape);
  return svg;
}

function paragraphs(text) {
  return text.trim().split(/\n\s*\n/).map((paragraph) => element("p", paragraph));
}

function setLink(link, url, protocols = ["http:", "https:", "file:"]) {
  if (!url) return false;
  try {
    const resolved = new URL(url, window.location.href);
    if (!protocols.includes(resolved.protocol)) return false;
    link.href = resolved.href;
    link.hidden = false;
    return true;
  } catch {
    return false;
  }
}

function renderList(items, className) {
  const list = element("ul", "", className);
  list.append(...items.map((item) => element("li", item)));
  return list;
}

function portfolioImage({ src, alt = "", width, height }) {
  const image = document.createElement("img");
  image.loading = "lazy";
  image.decoding = "async";
  image.alt = alt;
  image.setAttribute("width", width);
  image.setAttribute("height", height);
  image.src = src;
  return image;
}

document.querySelectorAll("[data-name]").forEach((node) => {
  node.textContent = profile.name;
});
document.title = profile.name + " | Data Engineer";
byId("intro").textContent = profile.intro;
byId("bio").replaceChildren(...paragraphs(profile.bio.trim() || profile.about));
if (profile.aboutPhoto) {
  const frame = byId("about-photo");
  frame.append(portfolioImage(profile.aboutPhoto));
  frame.hidden = false;
}
const photo = byId("photo");
photo.alt = "Portrait of " + profile.name;
if (profile.photo) photo.src = profile.photo;
setLink(byId("resume"), profile.resume);

for (const heading of document.querySelectorAll(".section-heading[data-icon]")) {
  heading.prepend(icon(heading.dataset.icon));
}

for (const skill of profile.skills) {
  const card = element("article", "", "skill-card");
  const project = profile.projects.find((entry) => entry.id === skill.projectId);
  const heading = element("h3", skill.title, "icon-heading");
  if (skill.icon) heading.prepend(icon(skill.icon));
  card.append(
    heading,
    element("p", skill.description),
    renderList(skill.technologies, "technologies"),
  );
  if (project) {
    const link = element("a", project.title, "case-link");
    link.href = "#project-" + project.id;
    card.append(link);
  }
  byId("skill-groups").append(card);
}

for (const project of profile.projects) {
  const card = element("article", "", project.featured || project.stages ? "card featured" : "card");
  card.id = "project-" + project.id;
  const content = element("div", "", "project-content");
  const heading = element("h3", project.title, "icon-heading");
  if (project.icon) heading.prepend(icon(project.icon));
  content.append(heading, element("p", project.context, "case-context"), element("p", project.description));
  const stack = element("dl", "", "project-stack");
  const groups = [
    ["Tech Stack", project.technologies ?? project.stack?.["Tech stack"] ?? project.stack?.["AWS services"]],
    ["Languages", project.languages ?? project.stack?.Languages],
  ];
  const dataTypes = project.dataTypes ?? project.stack?.["Data types"];
  if (dataTypes?.length) groups.push(["Data Types", dataTypes]);
  for (const [label, items] of groups) {
    const group = element("div");
    const values = element("dd");
    if (items?.length) {
      values.append(renderList(items, "technologies"));
    } else {
      values.append(element("span", "To confirm", "pending-detail"));
    }
    group.append(element("dt", label), values);
    stack.append(group);
  }
  content.append(stack);
  if (project.stages) {
    const stages = element("ol", "", "pipeline");
    for (const stage of project.stages) {
      const step = document.createElement("li");
      const details = document.createElement("details");
      details.open = stages.childElementCount === 0;
      details.append(element("summary", stage.name), element("p", stage.detail));
      step.append(details);
      stages.append(step);
    }
    content.append(stages);
  }
  if (project.caseStudy) {
    const details = element("details", "", "project-details");
    const notes = element("dl", "", "project-notes");
    for (const [key, label] of [
      ["challenge", "Challenge"], ["role", "My contribution"],
      ["approach", "Approach"], ["outcome", "Outcome"],
    ]) {
      const text = project.caseStudy[key]?.trim();
      if (!text) continue;

      const description = element("dd");
      description.append(...paragraphs(text));
      notes.append(element("dt", label), description);
    }
    if (notes.childElementCount) {
      details.append(element("summary", "Case study details"), notes);
      content.append(details);
    }
  }
  if (project.result) content.append(element("p", project.result, "result"));
  const link = element("a", project.linkLabel || "View project");
  if (setLink(link, project.url)) content.append(link);
  card.append(content);
  if (project.architectureIcons?.length) {
    const panel = element("div", "", "architecture-panel");
    const services = element("ul", "", "architecture-services");
    for (const { name, file } of project.architectureIcons) {
      const service = document.createElement("li");
      const symbol = portfolioImage({ src: "./images/aws/" + file + ".svg", width: 64, height: 64 });
      service.append(symbol, element("span", name));
      services.append(service);
    }
    panel.append(element("h4", "AWS services"), services);
    card.classList.add("has-visual");
    card.append(panel);
  } else if (project.image) {
    const visual = element("div", "", "project-visual");
    visual.append(portfolioImage(project.image));
    card.classList.add("has-visual");
    card.append(visual);
  }
  byId("projects").append(card);
}

function backgroundIdentity(title, detail, logo, detailClass = "") {
  const row = element("div", "", "background-identity");
  const artwork = profile.organizationLogos?.[logo];
  if (artwork) {
    const badge = element("div", "", "organization-logo");
    badge.append(portfolioImage(artwork));
    row.append(badge);
  }
  const text = document.createElement("div");
  text.append(element("h4", title), element("p", detail, detailClass));
  row.append(text);
  return row;
}

for (const job of profile.experience) {
  const entry = document.createElement("article");
  entry.append(backgroundIdentity(job.title, job.date, job.logo, "case-context"));
  if (job.bullets?.length) {
    entry.append(renderList(job.bullets, "credentials-list"));
  } else if (job.description) {
    entry.append(element("p", job.description));
  }
  byId("experience").append(entry);
}
for (const entry of profile.education) {
  byId("education").append(backgroundIdentity(entry.title, entry.description, entry.logo));
  if (entry.bullets?.length) {
    byId("education").append(renderList(entry.bullets, "credentials-list"));
  }
}
byId("certifications").append(renderList(profile.certifications, "credentials-list"));
byId("accomplishments").append(renderList(profile.accomplishments, "credentials-list"));

for (const entry of profile.contact) {
  const link = element("a", entry.label, "secondary");
  if (setLink(link, entry.url, ["http:", "https:", "mailto:", "tel:"])) {
    byId("contact-links").append(link);
    byId("contact").hidden = false;
    document.querySelector('nav a[href="#contact"]').hidden = false;
  }
}

if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;

      target.classList.add("scroll-revealed");
      observer.unobserve(target);
    }
  }, { rootMargin: "0px 0px -16px 0px" });

  const scrollItems = document.querySelectorAll(
    ".section-heading, .skill-card, .projects > .card, .background-grid > div, .about-content, .about-photo",
  );
  for (const item of scrollItems) {
    if (!item.closest("[hidden]") && item.getBoundingClientRect().top >= window.innerHeight) {
      reveal.observe(item);
    }
  }
}
