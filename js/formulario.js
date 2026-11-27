const form = document.querySelector("#refart-form");
const statusMessage = document.querySelector("#form-status");
const birthDate = document.querySelector("#nacimiento");

function getMaximumBirthDate() {
  const today = new Date();
  const maximum = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate()
  );
  return maximum.toISOString().slice(0, 10);
}

function setFieldError(field, message) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setCustomValidity(message);
  field.setAttribute("aria-invalid", message ? "true" : "false");
  if (error) {
    error.textContent = message;
  }
}

function validateField(field) {
  let message = "";

  if (field.validity.valueMissing) {
    message = "Completa este campo.";
  } else if (field.validity.typeMismatch) {
    message = "Introduce un correo electrónico válido.";
  } else if (field.validity.patternMismatch) {
    message = "Utiliza el formato +34 666 777 888.";
  } else if (field.validity.tooShort) {
    message = `Escribe al menos ${field.minLength} caracteres.`;
  } else if (field.validity.tooLong) {
    message = `No superes los ${field.maxLength} caracteres.`;
  } else if (field.validity.rangeOverflow) {
    message = "La fecha no puede corresponder a una persona menor de 18 años.";
  }

  setFieldError(field, message);
  return !message;
}

function validateAllFields() {
  const fields = [...form.querySelectorAll("input, select, textarea")];
  return fields.every(validateField);
}

birthDate.max = getMaximumBirthDate();

form.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => validateField(field));
  field.addEventListener("blur", () => validateField(field));
});

form.addEventListener("reset", () => {
  window.setTimeout(() => {
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.setCustomValidity("");
      field.setAttribute("aria-invalid", "false");
      const error = document.querySelector(`#${field.id}-error`);
      if (error) error.textContent = "";
    });
    statusMessage.textContent = "";
  }, 0);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const valid = validateAllFields();

  if (!valid || !form.checkValidity()) {
    statusMessage.textContent = "Revisa los campos marcados antes de enviar el formulario.";
    const firstInvalid = form.querySelector(":invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  statusMessage.textContent =
    "Tu formulario se ha validado correctamente. En una web real se enviaría al servidor.";
  form.reset();
});
