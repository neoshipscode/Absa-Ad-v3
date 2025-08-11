// Vanilla JavaScript wizard for campaign to ad creation
// Maintains state for step and mode, updates DOM accordingly.

(function () {
  const totalSteps = 6;
  let step = 0;
  let mode = 'brand';

  const modeSelect = document.getElementById('mode-select');
  const stepIndicator = document.getElementById('step-indicator');
  const contentDiv = document.getElementById('content');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  // Returns HTML string for each step based on current mode
  function getStepContent() {
    const modeName = mode === 'brand' ? 'Brand‑Building' : 'Sales‑Driving';
    switch (step) {
      case 0:
        return `
          <h2 class="text-2xl font-bold mb-2">Brief</h2>
          <p class="mb-2">Define the objective of your ${modeName} campaign, target audience and desired outcomes.</p>
          <textarea class="w-full border p-2 rounded" rows="4" placeholder="Describe your campaign objectives..."></textarea>
        `;
      case 1:
        return `
          <h2 class="text-2xl font-bold mb-2">Strategy</h2>
          <p class="mb-2">Outline the strategic pillars for this ${modeName} campaign. Consider your positioning, audience insights and channels.</p>
          <textarea class="w-full border p-2 rounded" rows="4" placeholder="Define your strategy..."></textarea>
        `;
      case 2:
        return `
          <h2 class="text-2xl font-bold mb-2">Offer & CTA</h2>
          <p class="mb-2">${mode === 'brand' ? 'Optional: specify an offer or call‑to‑action for your brand campaign.' : 'Required: define a compelling offer and clear CTA for your sales campaign.'}</p>
          <input type="text" class="w-full border p-2 rounded mb-2" placeholder="Offer headline..." />
          <input type="text" class="w-full border p-2 rounded" placeholder="Call to action..." />
        `;
      case 3:
        return `
          <h2 class="text-2xl font-bold mb-2">Copy Generation</h2>
          <p class="mb-2">Here you might generate draft copy variations. In this prototype, jot down your key messages.</p>
          <textarea class="w-full border p-2 rounded" rows="4" placeholder="Write your copy..."></textarea>
        `;
      case 4:
        return `
          <h2 class="text-2xl font-bold mb-2">QA & Compliance</h2>
          <p class="mb-2">Review your content for accuracy, brand consistency and legal compliance.</p>
          <ul class="list-disc pl-6 mb-2">
            <li>Does the messaging align with the brief?</li>
            <li>Are there any claims that require substantiation?</li>
            <li>Is the language appropriate for the target audience?</li>
          </ul>
        `;
      case 5:
        return `
          <h2 class="text-2xl font-bold mb-2">Export</h2>
          <p class="mb-2">You have completed the steps. Use your notes above to create the final assets.</p>
          <p>For a more advanced export (e.g. PDF or Word), integrate your own generator here.</p>
        `;
      default:
        return '';
    }
  }

  // Render function updates UI based on state
  function render() {
    // Update step indicator
    stepIndicator.textContent = `Step ${step + 1} of ${totalSteps}`;
    // Render content
    contentDiv.innerHTML = getStepContent();
    // Update button visibility
    prevBtn.style.visibility = step > 0 ? 'visible' : 'hidden';
    nextBtn.style.visibility = step < totalSteps - 1 ? 'visible' : 'hidden';
  }

  // Event listeners
  modeSelect.addEventListener('change', (e) => {
    mode = e.target.value;
    render();
  });
  prevBtn.addEventListener('click', () => {
    if (step > 0) {
      step--;
      render();
    }
  });
  nextBtn.addEventListener('click', () => {
    if (step < totalSteps - 1) {
      step++;
      render();
    }
  });

  // Initial render on DOM ready
  document.addEventListener('DOMContentLoaded', render);
})();