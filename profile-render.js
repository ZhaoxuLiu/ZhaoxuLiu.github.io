// Page layouts share one source of truth: profile.js. No HTML is accepted in data.
(() => {
  const p = window.ACADEMIC_PROFILE;
  const error = document.querySelector("[data-load-error]");
  if (!p || typeof p.name !== "string") {
    if (error) error.hidden = false;
    return;
  }
  const list = (value) => Array.isArray(value) ? value : [];
  const join = (values, separator = " · ") => values.filter(Boolean).join(separator);
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = String(text);
    if (className) node.className = className;
    return node;
  };
  const set = (selector, nodes) => document.querySelector(selector)?.replaceChildren(...nodes);
  const safeURL = (value) => {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value, document.baseURI);
      // Also permit relative assets in a locally opened file:// preview.
      if (["https:", "http:", "mailto:"].includes(url.protocol) ||
          (url.protocol === "file:" && !/^[a-z][a-z\d+.-]*:/i.test(value))) return value;
    } catch { /* An invalid URL is treated as an unfilled field. */ }
    return "";
  };
  const link = (label, url) => {
    const node = el("a", label);
    node.href = safeURL(url) || "#";
    if (node.getAttribute("href") === "#") node.dataset.placeholderLink = "";
    return node;
  };
  // Details accept [label](https://...) links, never raw HTML.
  const detailNode = (tag, value) => {
    const node = el(tag);
    const text = String(value ?? "");
    const pattern = /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g;
    let cursor = 0;
    for (const match of text.matchAll(pattern)) {
      node.append(text.slice(cursor, match.index));
      node.append(safeURL(match[2]) ? link(match[1], match[2]) : match[0]);
      cursor = match.index + match[0].length;
    }
    node.append(text.slice(cursor));
    return node;
  };
  const research = list(p.researchInterests);
  const papers = list(p.publications);
  const education = list(p.education);
  const experience = list(p.researchExperience);
  const awards = list(p.awards);
  const awardSummary = (award) => typeof award === "string" ? award : join([
    award.year, award.role, join([award.result, award.competition || award.title], ", "),
  ]);
  const social = [
    ["email", "Email", p.email ? "mailto:" + p.email : ""],
    ["scholar", "Google Scholar", p.links?.scholar],
    ["github", "GitHub", p.links?.github],
    ["orcid", "ORCID", p.links?.orcid],
    ["linkedin", "LinkedIn", p.links?.linkedin],
    ["x", "X", p.links?.x],
  ];
  function authors(paper, selectedIndexes) {
    const fragment = document.createDocumentFragment();
    const allAuthors = list(paper.authors);
    const indexes = selectedIndexes || allAuthors.map((_, index) => index);
    indexes.forEach((index, position) => {
      if (position) fragment.append(index > indexes[position - 1] + 1 ? ", …, " : ", ");
      const author = allAuthors[index];
      const name = el(author.me ? "strong" : "span", author.name);
      if (author.me && selectedIndexes) name.title = "Author " + (index + 1) + " of " + allAuthors.length;
      fragment.append(name);
      if (author.coFirst) {
        const marker = el("sup", "†", "author-contribution");
        marker.title = "Co-first Author";
        marker.setAttribute("aria-label", "Co-first Author");
        fragment.append(marker);
      }
    });
    return fragment;
  }
  function publicationAuthors(paper) {
    const allAuthors = list(paper.authors);
    const previewIndexes = allAuthors.map((_, index) => index)
      .filter((index) => index < 3 || allAuthors[index].coFirst || allAuthors[index].me || index === allAuthors.length - 1);
    const fullLine = () => {
      const line = el("p", null, "authors");
      line.append(authors(paper));
      return line;
    };
    if (allAuthors.length <= 6 || previewIndexes.length === allAuthors.length) return fullLine();

    const container = el("div", null, "publication-authors");
    const details = el("details", null, "author-disclosure");
    const summary = el("summary");
    const preview = el("span", null, "authors author-preview");
    preview.append(authors(paper, previewIndexes));
    const toggle = el("span", null, "author-toggle");
    toggle.append(el("span", "Show all " + allAuthors.length + " authors", "author-show"),
      el("span", "Show fewer authors", "author-hide"));
    summary.append(preview, toggle);
    details.append(summary, fullLine());
    const printLine = el("p", null, "authors author-print");
    printLine.append(authors(paper, previewIndexes));
    container.append(details, printLine);
    return container;
  }
  const venue = (paper) => join([paper.venue, paper.year], ", ");
  const citation = (paper) => join([
    list(paper.authors).map((a) => a.name).join(", "),
    paper.title,
    venue(paper),
  ], ". ") + ".";
  function paperLinks(paper, copyButton = false) {
    const container = el("div", null, "publication-links");
    [["Paper", paper.paperUrl], ["Project", paper.projectUrl]].forEach(([label, url]) => {
      if (safeURL(url) || p.templatePreview) container.append(link(label + " ↗", url));
    });
    if (copyButton) {
      const button = el("button", "Copy citation", "text-button");
      button.type = "button";
      button.dataset.citation = citation(paper);
      container.append(button);
    }
    return container;
  }
  function publicationEntry(paper) {
    const entry = el("article", null, "publication-card");
    if (safeURL(paper.image)) {
      const figure = el("div", null, "publication-visual");
      const img = el("img");
      img.src = safeURL(paper.image);
      img.alt = "Overview figure: " + paper.title;
      img.loading = "lazy";
      figure.append(img);
      entry.append(figure);
    } else {
      entry.classList.add("publication-card-text");
    }
    const copy = el("div", null, "publication-copy");
    copy.append(el("h3", paper.title), publicationAuthors(paper), el("p", venue(paper), "venue"));
    copy.append(paperLinks(paper, true));
    entry.append(copy);
    return entry;
  }
  function hideSection(selector, empty) {
    const section = document.querySelector(selector)?.closest("section");
    if (!section) return;
    section.hidden = empty;
    if (section.id) document.querySelectorAll('.site-nav a[href="#' + section.id + '"]')
      .forEach((anchor) => { anchor.hidden = empty; });
  }

  document.title = p.name + (document.querySelector("[data-cv]") ? " · CV" : " · Academic Homepage");
  document.querySelector('meta[name="description"]')?.setAttribute("content",
    join([p.name, p.role, p.institution, research.join(", ")]) + (p.templatePreview && !document.querySelector("[data-cv]") ? " — Template preview." : ""));
  document.querySelectorAll("[data-profile]").forEach((node) => {
    node.textContent = p[node.dataset.profile] || "";
  });
  document.querySelectorAll(".preview-note").forEach((node) => { node.hidden = !p.templatePreview; });
  document.querySelectorAll("[data-social]").forEach((node) => {
    const key = node.dataset.social;
    const url = key === "cv" ? "cv.pdf?v=__CV_PDF_VERSION__" : social.find((entry) => entry[0] === key)?.[2];
    node.href = safeURL(url) || "#";
    node.hidden = !safeURL(url) && !p.templatePreview;
    if (!safeURL(url)) node.dataset.placeholderLink = "";
  });
  const portrait = document.querySelector(".portrait-placeholder");
  if (portrait && safeURL(p.photo)) {
    const img = el("img");
    img.src = safeURL(p.photo);
    img.alt = "Portrait of " + p.name;
    portrait.classList.add("has-photo");
    portrait.removeAttribute("role");
    portrait.removeAttribute("aria-label");
    portrait.replaceChildren(img);
  }
  // A single multiline string owns the entire About Me section.
  // Keep old profile objects readable while their data is being migrated.
  let aboutParagraphs;
  if (typeof p.about === "string") {
    aboutParagraphs = p.about.replace(/\r\n?/g, "\n").split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim().replace(/\s*\n\s*/g, " ")).filter(Boolean);
  } else {
    const interests = research.length ? "My research interests include " + research.join(", ") + "." : "";
    aboutParagraphs = [
      "I am currently a " + p.role + (p.department ? " in " + p.department : "") + (p.institution ? " at " + p.institution : "") + ".",
      join([interests, p.about?.focus], " "),
      p.about?.background,
      p.email ? "I am always glad to exchange ideas about research and potential collaboration. Contact me at " + p.email + "." : "",
    ].filter(Boolean);
  }
  set("[data-about]", aboutParagraphs.map((text) => {
    const paragraph = el("p");
    // Plain text stays plain text; only written email addresses become links.
    const emailPattern = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
    let cursor = 0;
    for (const match of text.matchAll(emailPattern)) {
      paragraph.append(text.slice(cursor, match.index), link(match[0], "mailto:" + match[0]));
      cursor = match.index + match[0].length;
    }
    paragraph.append(text.slice(cursor));
    return paragraph;
  }));
  hideSection("[data-about]", !aboutParagraphs.length);
  set("[data-research]", research.map((item) => el("li", item)));
  hideSection("[data-research]", !research.length);
  set("[data-news]", list(p.news).map((item) => {
    const row = el("li");
    const date = el("time", item.date);
    if (/^\d{4}-\d{2}$/.test(item.date)) {
      const value = new Date(item.date + "-01T12:00:00Z");
      if (!Number.isNaN(value.getTime())) {
        date.dateTime = item.date;
        date.textContent = value.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
      }
    }
    row.append(date, el("p", item.text));
    return row;
  }));
  hideSection("[data-news]", !list(p.news).length);
  set("[data-publications]", papers.map(publicationEntry));
  hideSection("[data-publications]", !papers.length);
  const publicationHeading = document.querySelector("#publications h2");
  if (publicationHeading) publicationHeading.textContent = papers.length === 1 ? "Publication" : "Publications";
  const authorLegend = document.querySelector("[data-author-legend]");
  if (authorLegend) {
    const hasCoFirst = papers.some((paper) => list(paper.authors).some((author) => author.coFirst));
    authorLegend.textContent = hasCoFirst ? "†: Co-first Author" : "";
    authorLegend.hidden = !hasCoFirst;
  }
  function timelineEntry(item) {
    const row = el("article", null, "timeline-item");
    const copy = el("div");
    copy.append(el("h3", item.title), el("p", join([item.organization, item.location]), "timeline-org"));
    list(item.details).forEach((detail) => copy.append(detailNode("p", detail)));
    row.append(el("div", item.period, "timeline-date"), copy);
    return row;
  }
  function educationEntry(item) {
    const row = el("article", null, "education-item");
    if (safeURL(item.logo)) {
      const logo = el("img", null, "education-logo");
      logo.alt = (item.organization || "University") + " logo";
      logo.width = 64;
      logo.height = 64;
      logo.loading = "lazy";
      logo.decoding = "async";
      logo.addEventListener("error", () => {
        logo.remove();
        row.classList.remove("has-logo");
      }, { once: true });
      logo.src = safeURL(item.logo);
      row.classList.add("has-logo");
      row.append(logo);
    }
    const copy = el("div", null, "education-copy");
    const heading = el("div", null, "education-heading");
    heading.append(el("h3", item.organization));
    if (item.period) heading.append(el("span", item.period, "education-period"));
    copy.append(heading);
    if (item.title) copy.append(el("p", item.title, "education-degree"));
    if (item.location) copy.append(el("p", item.location, "education-location"));
    list(item.details).forEach((detail) => copy.append(detailNode("p", detail)));
    row.append(copy);
    return row;
  }
  set("[data-education]", education.map(educationEntry));
  hideSection("[data-education]", !education.length);
  const homepageExperience = experience.filter((item) => item.showOnHomepage);
  set("[data-experience]", homepageExperience.map(timelineEntry));
  hideSection("[data-experience]", !homepageExperience.length);
  const homepageAwards = awards.length
    ? awards.map((award) => el("li", awardSummary(award)))
    : (p.templatePreview ? [el("li", "Add verified awards in profile.js when you have relevant entries.", "awards-placeholder")] : []);
  set("[data-awards]", homepageAwards);
  hideSection("[data-awards]", !homepageAwards.length);
  const cv = document.querySelector("[data-cv]");
  if (cv) {
    const contents = [];
    const cvText = (value) => String(value ?? "")
      .replace(/[\u2010-\u2015\u2212]/g, "-")
      .replace(/,\s*/g, ", ")
      .replace(/\s*\(expected\)/gi, " (Expected)");
    const header = el("header", null, "cv-header");
    header.append(el("h1", p.name));
    if (p.cvHeadline || p.institution) {
      header.append(el("p", p.cvHeadline || join([p.role, p.institution], " at "), "cv-affiliation"));
    }
    if (safeURL(p.homepage)) {
      const homepage = el("p", null, "cv-homepage");
      homepage.append(link(p.homepage, p.homepage));
      header.append(homepage);
    }
    const contacts = el("p", null, "cv-contacts");
    const contactData = [
      ["", p.email, p.email ? "mailto:" + p.email : ""],
      ["", "GitHub", p.links?.github],
      ["", "Google Scholar", p.links?.scholar],
      ["", "ORCID", p.links?.orcid],
    ].filter(([, , url]) => safeURL(url));
    contactData.forEach(([label, text, url], index) => {
      const item = el("span", null, "cv-contact-item");
      if (index) {
        const separator = el("span", "|", "cv-contact-separator");
        separator.setAttribute("aria-hidden", "true");
        item.append(separator);
      }
      item.append(link(text, url));
      contacts.append(item);
    });
    if (contactData.length) header.append(contacts);
    contents.push(header);

    function section(title, nodes) {
      if (!nodes.length) return;
      const block = el("section", null, "cv-section");
      const rule = el("hr", null, "cv-rule");
      rule.setAttribute("aria-hidden", "true");
      block.append(el("h2", title), rule, ...nodes);
      contents.push(block);
    }
    function cvEducation(item) {
      const entry = el("article", null, "cv-entry cv-education");
      const heading = el("div", null, "cv-entry-heading");
      heading.append(el("strong", cvText(item.organization)));
      if (item.location) heading.append(el("span", cvText(item.location), "cv-entry-place"));
      entry.append(heading);
      const degree = el("div", null, "cv-entry-subheading");
      if (item.title) degree.append(el("em", cvText(item.title), "cv-entry-label"));
      if (item.period) degree.append(el("span", cvText(item.period), "cv-entry-period"));
      entry.append(degree);
      if (item.department) entry.append(el("p", cvText(item.department), "cv-entry-detail"));
      list(item.details).forEach((detail) => {
        const paragraph = detailNode("p", detail);
        paragraph.classList.add("cv-entry-detail");
        entry.append(paragraph);
      });
      return entry;
    }
    function cvExperience(item) {
      const entry = el("article", null, "cv-entry");
      const heading = el("div", null, "cv-entry-heading");
      heading.append(el("strong", cvText(item.organization)));
      if (item.location) heading.append(el("span", cvText(item.location), "cv-entry-place"));
      entry.append(heading);
      const role = el("div", null, "cv-entry-subheading");
      role.append(el("em", cvText(item.title), "cv-entry-label"));
      if (item.period) role.append(el("span", cvText(item.period), "cv-entry-period"));
      entry.append(role);
      list(item.details).forEach((detail) => {
        const paragraph = detailNode("p", detail);
        paragraph.classList.add("cv-entry-detail");
        entry.append(paragraph);
      });
      return entry;
    }
    function cvPublication(paper) {
      const entry = el("article", null, "cv-paper");
      const title = el("p", null, "cv-paper-title");
      const titleText = paper.title;
      title.append(safeURL(paper.paperUrl) ? link(titleText, paper.paperUrl) : titleText);
      const authorLine = el("p", null, "cv-paper-authors");
      const allAuthors = list(paper.authors);
      const indexes = allAuthors.length > 6
        ? allAuthors.map((_, index) => index)
          .filter((index) => index < 3 || allAuthors[index].coFirst || allAuthors[index].me || index === allAuthors.length - 1)
        : undefined;
      authorLine.append(authors(paper, indexes));
      const venueLine = el("p", null, "cv-paper-venue");
      venueLine.append(el("em", venue(paper)));
      entry.append(title, authorLine, venueLine);
      return entry;
    }
    function cvOpenSource(project) {
      const entry = el("article", null, "cv-entry cv-open-source");
      const heading = el("div", null, "cv-entry-heading");
      const title = el("strong", null, "cv-entry-label");
      title.append(safeURL(project.url) ? link(project.name, project.url) : project.name);
      heading.append(title);
      if (Number.isInteger(project.stars) && project.stars >= 0) {
        const metadata = el("span", null, "cv-project-metadata");
        metadata.append(project.stars.toLocaleString("en-US") + " GitHub stars");
        if (/^\d{4}-\d{2}-\d{2}$/.test(project.starsAsOf || "")) {
          const date = new Date(project.starsAsOf + "T12:00:00Z");
          if (!Number.isNaN(date.getTime())) {
            const dateLabel = date.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
            const time = el("time", dateLabel);
            time.dateTime = project.starsAsOf;
            time.title = "Repository star count checked on " + project.starsAsOf;
            metadata.append(" (", time, ")");
          }
        }
        heading.append(metadata);
      }
      entry.append(heading);
      if (project.role) entry.append(el("p", cvText(project.role), "cv-project-role"));
      if (project.description) entry.append(el("p", cvText(project.description), "cv-entry-detail"));
      return entry;
    }

    const researchStatement = typeof p.researchStatement === "string" ? p.researchStatement.trim() : research.join(", ");
    section("Research Interests", researchStatement ? [el("p", researchStatement, "cv-text")] : []);
    section("Education", education.map(cvEducation));
    if (papers.length) {
      const publicationNodes = papers.map(cvPublication);
      if (papers.some((paper) => list(paper.authors).some((author) => author.coFirst))) {
        publicationNodes.unshift(el("p", "†: Co-first Author", "cv-author-legend"));
      }
      section("Publications", publicationNodes);
    }
    section("Open-source Projects", list(p.openSourceProjects).map(cvOpenSource));
    section("Experience", experience.map(cvExperience));
    section("Awards", awards.map((award) => {
      if (typeof award === "string") {
        const line = el("p", null, "cv-award");
        const match = award.match(/^(\d{4})\s*[·,:-]\s*(.+)$/);
        if (match) line.append(el("span", cvText(match[2])), el("span", match[1], "cv-entry-period"));
        else line.append(cvText(award));
        return line;
      }
      const entry = el("article", null, "cv-entry cv-award-entry");
      const heading = el("div", null, "cv-entry-heading cv-award");
      heading.append(el("strong", cvText(award.competition || award.title)));
      entry.append(heading);
      const result = el("div", null, "cv-entry-subheading");
      const resultLabel = [award.role, award.result].filter(Boolean).map(cvText).join(" | ");
      if (resultLabel) result.append(el("em", resultLabel, "cv-entry-label"));
      if (award.year) result.append(el("span", award.year, "cv-entry-period"));
      entry.append(result);
      list(award.details).forEach((detail) => {
        const paragraph = detailNode("p", detail);
        paragraph.classList.add("cv-entry-detail");
        entry.append(paragraph);
      });
      return entry;
    }));
    section("Skills", list(p.skills).map((skill) => {
      const line = el("p", null, "cv-text");
      line.append(el("strong", skill.label + ": "), list(skill.items).join(", "));
      return line;
    }));
    cv.replaceChildren(...contents);
  }
})();
