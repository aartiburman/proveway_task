  document.addEventListener("DOMContentLoaded", function () {
    const radioButtons = document.querySelectorAll('input[name="unit"]');
    const cards = document.querySelectorAll('.bogo-card');

    function updateSelectors() {
      cards.forEach(card => {
        const radio = card.querySelector('input[name="unit"]');
        const selectors = card.querySelector('.selectors');
        if (radio.checked) {
          selectors.style.display = "block";
          card.classList.add("active");
        } else {
          selectors.style.display = "none";
          card.classList.remove("active");
        }
      });
    }

    // Initial load
    updateSelectors();

    // Change event
    radioButtons.forEach(radio => {
      radio.addEventListener('change', updateSelectors);
    });
  });

