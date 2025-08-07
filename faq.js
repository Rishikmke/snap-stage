document.addEventListener('DOMContentLoaded', function() {
  // FAQ Accordion Functionality
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const answer = question.nextElementSibling;
      
      // Close all other open items
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.querySelector('.faq-question').classList.remove('active');
          item.querySelector('.faq-answer').classList.remove('active');
        }
      });
      
      // Toggle current item
      question.classList.toggle('active');
      answer.classList.toggle('active');
    });
  });
  
  // FAQ Category Filter
  const categoryButtons = document.querySelectorAll('.category-btn');
  
  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      const category = button.dataset.category;
      const faqItems = document.querySelectorAll('.faq-item');
      
      if (category === 'all') {
        // Show all FAQs
        faqItems.forEach(item => {
          item.style.display = 'block';
        });
      } else {
        // Filter by category
        faqItems.forEach(item => {
          if (item.dataset.category === category) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      }
    });
  });
  
  // FAQ Search Functionality
  const faqSearch = document.getElementById('faqSearch');
  
  if (faqSearch) {
    faqSearch.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      const faqItems = document.querySelectorAll('.faq-item');
      
      faqItems.forEach(item => {
        const question = item.querySelector('.faq-question').textContent.toLowerCase();
        const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
        
        if (question.includes(searchTerm) || answer.includes(searchTerm)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
});