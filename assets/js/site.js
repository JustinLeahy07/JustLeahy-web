// Opens and closes the menu on phones
const burger = document.querySelector(".burger");
burger.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", burger.getAttribute("aria-expanded") !== "true");
});

// Work page: the three photos at the top switch between Research, Policy, and Outdoors & Media
const parts = document.querySelector(".parts");
if (parts) {
  const sections = [...document.querySelectorAll(".part")];
  const show = (id) => {
    const target = id && document.getElementById(id);
    const open = (target && target.closest(".part")) || sections[0];
    sections.forEach((section) => { section.hidden = section !== open; });
    parts.querySelectorAll("a").forEach((link) => {
      if (link.hash === `#${open.id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    if (target && target !== open) target.scrollIntoView();
  };
  parts.classList.add("on");
  parts.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    event.preventDefault();
    history.replaceState(null, "", link.hash);
    show(link.hash.slice(1));
  });
  addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1));
}

// Contact form: opens an email to me with everything filled in
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const { name, subject, message } = form.elements;
    const body = `${message.value}\n\n${name.value}`;
    location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`;
    document.getElementById("sent").hidden = false;
  });
}
