const form = document.querySelector(".contact-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const URL = "https://formspree.io/f/xvzvzbqp"
  try {
    const response = await fetch(URL, {
      method: "POST",
      body: formData,
      headers: {
        "Accept": "application/json"
      }
    });

    if (response.ok) {
      alert("Message sent successfully!");
      form.reset();
    } else {
      alert("Something went wrong.");
    }
  } catch (error) {
    alert("Error submitting form.");
  }
});
