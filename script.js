(function () {
  const formSection = document.getElementById("lead-form-section");
  const form = document.getElementById("lead-form");
  const phoneInput = document.getElementById("lead-phone");
  const phoneCode = document.getElementById("lead-phone-code");

  const messages = {
    firstName: "Ingrese su nombre, minimo 2 caracteres.",
    lastName: "Ingrese su apellido, minimo 2 caracteres.",
    email: "Ingrese un correo electronico valido.",
    phone: "Ingrese un numero de telefono valido.",
  };

  function setError(input, message) {
    const error = document.querySelector('[data-error-for="' + input.id + '"]');
    input.classList.toggle("lead-invalid", Boolean(message));

    if (input === phoneInput && phoneCode) {
      phoneCode.classList.toggle("lead-invalid", Boolean(message));
    }

    if (error) error.textContent = message || "";
  }

  function validateField(input) {
    const value = input.value.trim();
    let message = "";

    if (input.name === "firstName" && value.length < 2)
      message = messages.firstName;
    if (input.name === "lastName" && value.length < 2)
      message = messages.lastName;
    if (input.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      message = messages.email;
    if (input.name === "phone") {
      const digitCount = value.replace(/\D/g, "").length;
      if (!phoneCode.value || digitCount < 7) message = messages.phone;
    }

    setError(input, message);
    return !message;
  }

  function scrollToForm() {
    if (formSection)
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function getFullPhoneNumber() {
    return phoneCode.value + phoneInput.value.replace(/\D/g, "");
  }

  document.addEventListener(
    "click",
    function (event) {
      const target = event.target.closest("a, button");
      if (!target || !formSection) return;
      if (target.closest("#lead-form") || target.type === "submit") return;
      event.preventDefault();
      scrollToForm();
    },
    true,
  );

  if (form) {
    form.querySelectorAll("input, select").forEach(function (field) {
      field.addEventListener("blur", function () {
        validateField(field.name === "countryCode" ? phoneInput : field);
      });

      field.addEventListener("input", function () {
        const target = field.name === "countryCode" ? phoneInput : field;
        if (target.classList.contains("lead-invalid")) validateField(target);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const fields = Array.from(
        form.querySelectorAll(
          'input[name="firstName"], input[name="lastName"], input[name="email"], input[name="phone"]',
        ),
      );
      const valid = fields.every(validateField);
      if (!valid) return;

      phoneInput.value = getFullPhoneNumber();
      window.location.href = "gracias.html";
    });
  }
})();
