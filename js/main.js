/* ============================================
   MINI SITE — JAVASCRIPT PRINCIPAL
   Navigation, animations au scroll, utilitaires
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- NAVBAR : scroll effect ----
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // ---- NAVBAR : menu burger mobile ----
  const burger = document.querySelector('.navbar__burger');
  const navLinks = document.querySelector('.navbar__links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    // Fermer le menu quand on clique sur un lien
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ---- NAVBAR : lien actif ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- ANIMATIONS AU SCROLL (Intersection Observer) ----
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in');

  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // N'animer qu'une seule fois
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  }

  // ---- SMOOTH SCROLL pour les ancres ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- WELLNESS CHECK : formulaire dynamique multi-étapes ----
  const wellnessForm = document.querySelector('[data-wellness-form]');
  if (wellnessForm) {

    // Contenu dynamique de l'étape 2 et 3 selon l'humeur choisie
    const moodFlows = {
      great: {
        followupTag: '🎉 Génial',
        followupTitle: 'Qu\'est-ce qui te rend si heureux·se aujourd\'hui ?',
        followupText: 'Partage ce qui illumine ta journée — ça pourrait inspirer quelqu\'un d\'autre.',
        finalEmoji: '🌈',
        finalTitle: 'Continue de rayonner !',
        finalText: 'Merci d\'avoir partagé ton énergie positive. Profite bien de ta journée !'
      },
      good: {
        followupTag: '✨ Sympa',
        followupTitle: 'Qu\'est-ce qui te met de bonne humeur ?',
        followupText: 'Une petite chose, un détail, une rencontre... Tout compte.',
        finalEmoji: '☀️',
        finalTitle: 'Belle journée à toi !',
        finalText: 'Garde cette belle énergie. Bonne continuation !'
      },
      okay: {
        followupTag: '🌿 Petite pause',
        followupTitle: 'Qu\'est-ce qui pourrait améliorer ta journée ?',
        followupText: 'Parfois identifier ce qui cloche est déjà un premier pas.',
        finalEmoji: '🍵',
        finalTitle: 'Prends soin de toi.',
        finalText: 'Une petite pause, un thé, un moment pour respirer — tu mérites ça aussi.'
      },
      bad: {
        followupTag: '💜 On t\'écoute',
        followupTitle: 'Veux-tu en dire un peu plus ?',
        followupText: 'C\'est OK de ne pas aller bien. Écrire peut parfois aider — mais rien n\'est obligatoire.',
        finalEmoji: '🤗',
        finalTitle: 'Merci de t\'être confié·e.',
        finalText: 'Si tu traverses une période difficile, n\'hésite pas à en parler à un proche ou un professionnel. Tu n\'es pas seul·e.'
      }
    };

    const steps = wellnessForm.querySelectorAll('.wellness__step');
    const progressBar = wellnessForm.parentElement.querySelector('[data-progress-bar]');
    const moodButtons = wellnessForm.querySelectorAll('[data-mood]');
    const followupTag = wellnessForm.querySelector('[data-followup-tag]');
    const followupTitle = wellnessForm.querySelector('[data-followup-title]');
    const followupText = wellnessForm.querySelector('[data-followup-text]');
    const followupInput = wellnessForm.querySelector('[data-followup-input]');
    const finalEmoji = wellnessForm.querySelector('[data-final-emoji]');
    const finalTitle = wellnessForm.querySelector('[data-final-title]');
    const finalText = wellnessForm.querySelector('[data-final-text]');
    const backBtn = wellnessForm.querySelector('[data-action="back"]');
    const restartBtn = wellnessForm.querySelector('[data-action="restart"]');

    let currentMood = null;

    const goToStep = (n) => {
      steps.forEach(step => {
        step.classList.toggle('is-active', step.dataset.step === String(n));
      });
      if (progressBar) {
        progressBar.style.width = ((n / steps.length) * 100) + '%';
      }
    };

    // Étape 1 → 2 : choix de l'humeur
    moodButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        currentMood = btn.dataset.mood;
        moodButtons.forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');

        const flow = moodFlows[currentMood];
        followupTag.textContent = flow.followupTag;
        followupTitle.textContent = flow.followupTitle;
        followupText.textContent = flow.followupText;
        followupInput.value = '';

        goToStep(2);
      });
    });

    // Bouton retour
    if (backBtn) {
      backBtn.addEventListener('click', () => goToStep(1));
    }

    // Étape 2 → 3 : envoi
    wellnessForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!currentMood) return;
      const flow = moodFlows[currentMood];
      finalEmoji.textContent = flow.finalEmoji;
      finalTitle.textContent = flow.finalTitle;
      finalText.textContent = flow.finalText;
      goToStep(3);
    });

    // Recommencer
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        currentMood = null;
        moodButtons.forEach(b => b.classList.remove('is-selected'));
        followupInput.value = '';
        goToStep(1);
      });
    }

    // État initial
    goToStep(1);
  }

  // ---- NEWSLETTER FORM (démo) ----
  const ctaForm = document.querySelector('.cta-box__form');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = ctaForm.querySelector('.cta-box__input');
      if (input && input.value) {
        const btn = ctaForm.querySelector('.cta-box__btn');
        const originalText = btn.textContent;
        btn.textContent = 'Merci !';
        btn.style.background = 'var(--color-secondary)';
        input.value = '';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
        }, 3000);
      }
    });
  }

});
