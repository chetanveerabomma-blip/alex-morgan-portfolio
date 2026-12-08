/**
 * Minimal progressive-enhancement script for accessible contact form validation.
 * Works with keyboard navigation and announces errors/success via aria-live="polite".
 */
(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  const statusRegion = document.getElementById("form-status");

  if (!form || !statusRegion) {
    return;
  }

  // Enable custom inline validation when JavaScript is active;
  // native HTML5 validation remains intact if JavaScript fails to load.
  form.setAttribute("novalidate", "");

  const fields = [
    {
      input: document.getElementById("contact-name"),
      errorEl: document.getElementById("contact-name-error"),
      label: "Name",
      validate: (value) => {
        if (!value.trim()) {
          return "Error: Enter your full name.";
        }
        return "";
      }
    },
    {
      input: document.getElementById("contact-email"),
      errorEl: document.getElementById("contact-email-error"),
      label: "Email",
      validate: (value) => {
        const trimmed = value.trim();
        if (!trimmed) {
          return "Error: Enter your email address.";
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(trimmed)) {
          return "Error: Enter a valid email address such as name@domain.com.";
        }
        return "";
      }
    },
    {
      input: document.getElementById("contact-subject"),
      errorEl: document.getElementById("contact-subject-error"),
      label: "Subject",
      validate: (value) => {
        if (!value.trim()) {
          return "Error: Enter a subject for your message.";
        }
        return "";
      }
    },
    {
      input: document.getElementById("contact-message"),
      errorEl: document.getElementById("contact-message-error"),
      label: "Message",
      validate: (value) => {
        const trimmed = value.trim();
        if (!trimmed) {
          return "Error: Enter a message before submitting.";
        }
        if (trimmed.length < 10) {
          return "Error: Message must be at least 10 characters long.";
        }
        return "";
      }
    }
  ];

  function setFieldError(field, message) {
    if (!field.input || !field.errorEl) {
      return;
    }
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
      field.errorEl.textContent = message;
      field.errorEl.hidden = false;
    } else {
      field.input.removeAttribute("aria-invalid");
      field.errorEl.textContent = "";
      field.errorEl.hidden = true;
    }
  }

  function clearStatus() {
    statusRegion.className = "form-status";
    statusRegion.replaceChildren();
  }

  // Clear an individual field's error as soon as the user fixes it.
  fields.forEach((field) => {
    if (!field.input) {
      return;
    }
    field.input.addEventListener("input", () => {
      if (field.input.getAttribute("aria-invalid") === "true") {
        const errorMessage = field.validate(field.input.value);
        setFieldError(field, errorMessage);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearStatus();

    const errors = [];

    fields.forEach((field) => {
      if (!field.input) {
        return;
      }
      const message = field.validate(field.input.value);
      setFieldError(field, message);
      if (message) {
        errors.push({
          id: field.input.id,
          label: field.label,
          message
        });
      }
    });

    if (errors.length > 0) {
      statusRegion.classList.add("is-error");

      const heading = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = `Please fix ${errors.length} ${errors.length === 1 ? "error" : "errors"} below:`;
      heading.appendChild(strong);

      const list = document.createElement("ul");
      errors.forEach((err) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${err.id}`;
        link.textContent = `${err.label} — ${err.message.replace(/^Error:\s*/, "")}`;
        link.addEventListener("click", (clickEvent) => {
          clickEvent.preventDefault();
          const target = document.getElementById(err.id);
          if (target) {
            target.focus();
          }
        });
        item.appendChild(link);
        list.appendChild(item);
      });

      statusRegion.append(heading, list);
      statusRegion.focus();
      return;
    }

    const senderName = fields[0].input ? fields[0].input.value.trim() : "there";

    // CUSTOMIZE: Replace this demo confirmation with a fetch() request to your
    // form backend (e.g., Formspree, Netlify Forms, or your own API endpoint).
    form.reset();
    statusRegion.classList.add("is-success");

    const successMsg = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = `Thank you, ${senderName}.`;
    successMsg.appendChild(strong);
    successMsg.appendChild(
      document.createTextNode(
        " Your message passed validation. Since this is a static template, connect a form endpoint in js/main.js or email hello@alexmorgan.example.com directly."
      )
    );
    statusRegion.appendChild(successMsg);
    statusRegion.focus();
  });
})();
