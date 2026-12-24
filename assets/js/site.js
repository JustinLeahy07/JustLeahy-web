// Opens and closes the menu on phones
const burger = document.querySelector(".burger");
burger.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", burger.getAttribute("aria-expanded") !== "true");
});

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
