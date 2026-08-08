// ============================================
// Step 3: mouseover / mouseleave (reused from the earlier homework)
// ============================================
const thumbnails = document.querySelectorAll('.thumbnail');

thumbnails.forEach(function (thumbnail) {
  thumbnail.addEventListener('mouseover', upDate);
  thumbnail.addEventListener('mouseleave', undo);

  // ============================================
  // Step 6: onfocus / onblur - same pattern as mouseover/mouseleave
  // This makes the gallery work with keyboard Tab navigation too
  // ============================================
  thumbnail.addEventListener('focus', upDate);
  thumbnail.addEventListener('blur', undo);
});

// Runs on mouseover AND on focus (keyboard)
function upDate(event) {
  console.log('upDate triggered');

  const previewPic = event.target;
  console.log('alt:', previewPic.alt);
  console.log('src:', previewPic.src);

  document.getElementById('image').textContent = previewPic.alt;
  document.getElementById('image').style.backgroundImage =
    "url('" + previewPic.src + "')";
}

// Runs on mouseleave AND on blur (keyboard)
function undo(event) {
  console.log('undo triggered');

  document.getElementById('image').style.backgroundImage = "url('')";
  document.getElementById('image').textContent =
    'Hover or Tab to an image below to display it here.';
}

// ============================================
// Step 8 & 9: onload event -> function that adds tabindex to every figure
// ============================================
window.addEventListener('load', addTabIndex);

function addTabIndex() {
  // Step 9.1: confirm the event triggers
  console.log('addTabIndex triggered - page has loaded');

  // Step 9.2: loop through every figure element
  const figures = document.querySelectorAll('figure');

  for (let i = 0; i < figures.length; i++) {
    // Step 9.3: add the tabindex attribute so each figure is keyboard-focusable
    figures[i].setAttribute('tabindex', '0');
  }
}
