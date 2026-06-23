const faqButtons = document.querySelectorAll("[data-faq-button]");
const heroButtons = document.querySelectorAll("[data-scroll-target]");
const waitlistForm = document.querySelector("[data-waitlist-form]");
const waitlistMessage = document.querySelector("[data-waitlist-message]");

function scrollToTarget(selector) {
  const target = document.querySelector(selector);

  if (target) {
    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

heroButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-scroll-target");

    if (target) {
      scrollToTarget(target);
    }
  });
});

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const panelId = button.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);
    const expanded = button.getAttribute("aria-expanded") === "true";

    faqButtons.forEach((otherButton) => {
      const otherPanel = document.getElementById(otherButton.getAttribute("aria-controls"));
      otherButton.setAttribute("aria-expanded", "false");
      if (otherPanel) {
        otherPanel.hidden = true;
      }
    });

    button.setAttribute("aria-expanded", String(!expanded));

    if (panel) {
      panel.hidden = expanded;
    }
  });
});

if (waitlistForm) {
  waitlistForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!waitlistForm.reportValidity()) {
      return;
    }

    const formData = new FormData(waitlistForm);
    const payload = Object.fromEntries(formData.entries());

    localStorage.setItem("dmhealth-waitlist", JSON.stringify(payload));
    waitlistForm.reset();

    if (waitlistMessage) {
      waitlistMessage.hidden = false;
      waitlistMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });
}
