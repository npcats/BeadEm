const categories = document.getElementById('categories');
const earrings = document.getElementById('earrings');
const triangle = document.getElementById('triangle');

const extraCollections = {
  arrow: document.getElementById('arrow'),
  facet: document.getElementById('facet'),
  teardrop: document.getElementById('teardrop'),
  variety: document.getElementById('variety'),
};

function setShopSections({ showCategoriesSection, showEarringsSection, showTriangleSection, showCollection = null }) {
  categories.classList.toggle('hidden', !showCategoriesSection);
  earrings.classList.toggle('hidden', !showEarringsSection);
  triangle.classList.toggle('hidden', !showTriangleSection);
  Object.entries(extraCollections).forEach(([name, section]) => {
    section.classList.toggle('hidden', name !== showCollection);
  });

  document.getElementById('shop').scrollIntoView();
}

function showCategories() {
  setShopSections({
    showCategoriesSection: true,
    showEarringsSection: false,
    showTriangleSection: false,
  });
}

function showEarrings() {
  setShopSections({
    showCategoriesSection: false,
    showEarringsSection: true,
    showTriangleSection: false,
  });
}

function showTriangleTwist() {
  setShopSections({
    showCategoriesSection: false,
    showEarringsSection: false,
    showTriangleSection: true,
  });
}

function showCollection(name) {
  setShopSections({
    showCategoriesSection: false,
    showEarringsSection: false,
    showTriangleSection: false,
    showCollection: name,
  });
}

function showArrow() { showCollection('arrow'); }
function showFacet() { showCollection('facet'); }
function showTeardrop() { showCollection('teardrop'); }
function showVariety() { showCollection('variety'); }

const contactForm = document.getElementById('contactForm');
const msg = document.getElementById('msg');

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!msg) return;

    msg.textContent = 'Versturen...';

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        contactForm.reset();
        msg.textContent = 'Je bericht is verzonden! Ik neem zo snel mogelijk contact met je op.';
      } else {
        throw new Error('Formspree submission failed');
      }
    } catch (error) {
      msg.textContent = 'Er ging iets mis. Probeer het later opnieuw of neem contact op via WhatsApp.';
    }
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
