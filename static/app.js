(() => {
  // 1. Scroll-spy for left sidebar navigation
  const navLinks = Array.from(document.querySelectorAll('.sidebar-nav a'));
  const sections = navLinks
    .map((a) => {
      const href = a.getAttribute('href') || '';
      return href.startsWith('#') ? document.getElementById(href.slice(1)) : null;
    })
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach((a) => {
      const active = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('active', active);
      if (active) {
        a.setAttribute('aria-current', 'location');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length > 0) {
    let ticking = false;

    function updateActiveSection() {
      ticking = false;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveLink(sections[sections.length - 1].id);
        return;
      }

      const offset = 120;
      let current = sections[0];
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= offset) {
          current = sec;
        } else {
          break;
        }
      }
      setActiveLink(current.id);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveSection);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActiveSection();
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').slice(1);
      setActiveLink(targetId);
    });
  });

  // 2. Cite this paper popover & Copy BibTeX (Paper page)
  const citeBtn = document.getElementById('cite-btn');
  const citePopover = document.getElementById('cite-popover');
  const copyCiteBtn = document.getElementById('copy-cite-btn');
  const citeBibtex = document.getElementById('cite-bibtex');
  const pdfBtn = document.getElementById('pdf-btn');

  if (citeBtn && citePopover) {
    citeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = citePopover.classList.toggle('open');
      citeBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!citePopover.contains(e.target) && e.target !== citeBtn) {
        citePopover.classList.remove('open');
        citeBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (copyCiteBtn && citeBibtex) {
    copyCiteBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(citeBibtex.textContent.trim());
        copyCiteBtn.textContent = 'Copied';
        setTimeout(() => {
          copyCiteBtn.textContent = 'Copy BibTeX';
        }, 1600);
      } catch {
        copyCiteBtn.textContent = 'Select & copy above';
      }
    });
  }

  if (pdfBtn) {
    pdfBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // 3. Archive search index across both pages
  const searchInput = document.getElementById('paper-search');
  const searchResults = document.getElementById('search-results');

  const root = window.ARCHIVE_ROOT || '/';
  const archiveIndex = [
    {
      title: 'On the Vanishing of the Salagadoola–Mechicca–Boola Monomial',
      meta: 'Paper · Mr. H. Garrison (2011)',
      url: `${root}#abstract`,
      keywords: 'salagadoola mechicca boola bibbidi bobbidi boo commutative rings cubic degeneracies abstract'
    },
    {
      title: '1. Introduction — Five-Equation System S',
      meta: 'Paper · Introduction',
      url: `${root}#1-introduction`,
      keywords: 'introduction overdetermined polynomial system lexical assignment'
    },
    {
      title: '2. Algebraic Formulation and Cancellation Axiomatics',
      meta: 'Paper · Section 2',
      url: `${root}#2-algebraic-formulation-and-cancellation-axiomatics`,
      keywords: 'additive cancellation lemma semirings tropical boolean'
    },
    {
      title: '3. Structural Decomposition via Gröbner Bases',
      meta: 'Paper · Section 3',
      url: `${root}#3-structural-decomposition-via-grobner-bases`,
      keywords: 'grobner basis lexicographic monomial ordering primary decomposition singular locus'
    },
    {
      title: '4. Arithmetic and Field-Theoretic Consequences',
      meta: 'Paper · Section 4',
      url: `${root}#4-arithmetic-and-field-theoretic-consequences`,
      keywords: 'integral divisibility finite fields zero divisor obstructions'
    },
    {
      title: '5. Real-Analytic Stability & 6. Concluding Remarks',
      meta: 'Paper · Sections 5–6',
      url: `${root}#5-real-analytic-stability-of-the-reduced-manifold`,
      keywords: 'real-analytic stability non-commutative algebras higher-order perturbations'
    },
    {
      title: 'References (Atiyah–MacDonald, Cox–Little–O’Shea, Eisenbud, Golan)',
      meta: 'Paper · References',
      url: `${root}#references`,
      keywords: 'atiyah macdonald cox little oshea eisenbud david hoffman livingston golan references'
    },
    {
      title: 'Mr. H. Garrison — Author Biography',
      meta: 'Author · South Park Elementary',
      url: `${root}authors/mr-garrison/#about`,
      keywords: 'mr garrison herbert garrison h garrison south park elementary biography mechanical engineering commutative algebra pedagogy'
    }
  ];

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchResults.classList.remove('open');
        searchResults.innerHTML = '';
        return;
      }

      const matches = archiveIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q) ||
          item.keywords.includes(q)
      );

      if (matches.length === 0) {
        searchResults.innerHTML =
          '<div class="search-result-item"><span class="search-result-meta">No matching entries in archive</span></div>';
      } else {
        searchResults.innerHTML = matches
          .map(
            (m) =>
              `<a class="search-result-item" href="${m.url}" role="option">${m.title}<span class="search-result-meta">${m.meta}</span></a>`
          )
          .join('');
      }
      searchResults.classList.add('open');
    });

    document.addEventListener('click', (e) => {
      if (!searchResults.contains(e.target) && e.target !== searchInput) {
        searchResults.classList.remove('open');
      }
    });
  }

  // 4. Lazy-load animated replacement images after initial page load
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const animatedImgs = document.querySelectorAll('img[data-animated-src]');
    if (animatedImgs.length > 0) {
      const upgrade = () => {
        const loadImg = (img) => {
          const src = img.dataset.animatedSrc;
          if (!src) return;
          const preload = new Image();
          preload.src = src;
          (preload.decode ? preload.decode() : new Promise((res, rej) => {
            preload.onload = res;
            preload.onerror = rej;
          }))
            .then(() => { img.src = src; })
            .catch(() => {});
        };

        if ('IntersectionObserver' in window) {
          const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              io.unobserve(entry.target);
              loadImg(entry.target);
            });
          }, { rootMargin: '200px' });
          animatedImgs.forEach((img) => io.observe(img));
        } else {
          animatedImgs.forEach(loadImg);
        }
      };

      if (document.readyState === 'complete') {
        upgrade();
      } else {
        window.addEventListener('load', upgrade, { once: true });
      }
    }
  }
})();
