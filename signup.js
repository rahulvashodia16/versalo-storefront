(() => {
  const form = document.getElementById("signup");
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const success = document.getElementById("success");
  let signedUp = false;

  window.dataLayer = window.dataLayer || [];
  form.noValidate = true;

  function validEmail(value) {
    // Chrome accepts consecutive dots in the local part and single-label domains.
    if (!email.validity.valid) return false;
    const [local, domain] = value.split("@");
    return domain?.includes(".") && !local.startsWith(".") &&
      !local.endsWith(".") && !local.includes("..");
  }

  function validate(field) {
    const error = document.getElementById(field.id + "-error");
    const value = field.value.trim();
    let message = "";
    if (field === name && !value) {
      message = "Enter your name.";
    } else if (field === email && !validEmail(value)) {
      message = "Enter a valid email address, like you@shop.com.";
    }
    error.textContent = message;
    error.hidden = !message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  }

  for (const field of [name, email]) {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validate(field);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (signedUp) return;

    const invalid = [name, email].filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    signedUp = true;
    form.hidden = true;
    success.hidden = false;
    success.focus();
    window.dataLayer.push({event: "generate_lead", plan: "starter"});
  });
  form.querySelector("button").disabled = false;
})();
