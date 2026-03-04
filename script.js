// Page navigation
const pages = ['page1', 'page2', 'page3', 'page4', 'page5', 'pageFinal'];
let currentPage = 0;
let autoAdvanceTimer = null;
let noClickCount = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupPageNavigation();
  setupButtons();
  startAutoAdvance();
});

function setupPageNavigation() {
  // Click/tap on left half goes back, right half goes forward
  pages.forEach((pageId, index) => {
    const page = document.getElementById(pageId);
    if (page) {
      page.addEventListener('click', (e) => {
        // Don't navigate if clicking on buttons
        if (e.target.closest('.btn') || e.target.closest('.buttons-container')) {
          return;
        }
        // Don't navigate from page 5 (Valentine question) or final page
        if (index === 4 || index === 5) {
          return;
        }
        
        // Get click position relative to screen width
        const clickX = e.clientX;
        const screenWidth = window.innerWidth;
        
        if (clickX < screenWidth / 2) {
          // Left side - go back
          goToPrevPage();
        } else {
          // Right side - go forward
          goToNextPage();
        }
      });
    }
  });
}

function setupButtons() {
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');

  if (yesBtn) {
    yesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      // Go to celebration page
      goToPage(5);
    });
  }

  if (noBtn) {
    noBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      handleNoClick();
    });
  }
}

function handleNoClick() {
  const yesBtn = document.getElementById('yesBtn');
  noClickCount++;

  // Remove previous grow classes
  yesBtn.classList.remove('grow-1', 'grow-2', 'grow-3', 'grow-4', 'grow-5', 'grow-6');

  if (noClickCount >= 6) {
    // After 6 clicks, Yes completely covers No
    yesBtn.classList.add('grow-6');
  } else if (noClickCount === 5) {
    yesBtn.classList.add('grow-5');
  } else if (noClickCount === 4) {
    yesBtn.classList.add('grow-4');
  } else if (noClickCount === 3) {
    yesBtn.classList.add('grow-3');
  } else if (noClickCount === 2) {
    yesBtn.classList.add('grow-2');
  } else if (noClickCount === 1) {
    yesBtn.classList.add('grow-1');
  }
}

function goToNextPage() {
  if (currentPage < pages.length - 2) { // Don't auto-advance past page 5
    goToPage(currentPage + 1);
  }
}

function goToPrevPage() {
  if (currentPage > 0) {
    goToPage(currentPage - 1);
  }
}

function goToPage(index) {
  // Clear any existing timer
  clearAutoAdvance();

  // Hide current page
  const currentPageEl = document.getElementById(pages[currentPage]);
  if (currentPageEl) {
    currentPageEl.classList.remove('active');
  }

  // Show new page
  currentPage = index;
  const newPageEl = document.getElementById(pages[currentPage]);
  if (newPageEl) {
    newPageEl.classList.add('active');
  }

  // Start auto-advance for pages 1-4 (not page 5 with buttons or final)
  if (currentPage < 4) {
    startAutoAdvance();
  }
}

function startAutoAdvance() {
  clearAutoAdvance();
  // Auto advance after 4 seconds
  autoAdvanceTimer = setTimeout(() => {
    if (currentPage < 4) { // Don't auto-advance past page 4
      goToNextPage();
    }
  }, 4000);
}

function clearAutoAdvance() {
  if (autoAdvanceTimer) {
    clearTimeout(autoAdvanceTimer);
    autoAdvanceTimer = null;
  }
}

// Keyboard navigation (for desktop)
document.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
    if (currentPage < 4) {
      goToNextPage();
    }
  } else if (e.key === 'ArrowLeft') {
    if (currentPage > 0 && currentPage < 5) {
      goToPrevPage();
    }
  }
});
