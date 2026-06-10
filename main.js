/* ================================================
   Henok Birhanu — Main Scripts
   Preloader, Navigation, Scroll Effects,
   Skills Orbit, Popups
   ================================================ */

// ======== PRELOADER ========
    (function() {
      var counter = document.getElementById('preloaderCount');
      var fill = document.getElementById('preloaderFill');
      var preloader = document.getElementById('preloader');
      var count = 0;
      var interval = setInterval(function() {
        count += Math.floor(Math.random() * 8) + 2;
        if (count >= 100) {
          count = 100;
          clearInterval(interval);
          counter.textContent = '100';
          fill.style.width = '100%';
          setTimeout(function() {
            preloader.classList.add('hidden');
            // Trigger hero animations after preloader
            document.querySelectorAll('.hero-anim').forEach(function(el) { el.classList.add('go'); });
            document.querySelectorAll('.letter-anim').forEach(function(el) { el.classList.add('go'); });
          }, 400);
        }
        counter.textContent = count;
        fill.style.width = count + '%';
      }, 50);
    })();

    // ======== CUSTOM CURSOR ========
    (function() {
      var dot = document.getElementById('cursorDot');
      var ring = document.getElementById('cursorRing');
      var mouseX = 0, mouseY = 0;
      var ringX = 0, ringY = 0;

      document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
      });

      // Smooth ring follow
      function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(animateRing);
      }
      animateRing();

      // Hover effect on interactive elements
      var hoverEls = document.querySelectorAll('a, button, .project-card, .service-card, .skill-word, .testimonial-card, .award-card, .horiz-card, .social-link, .form-input');
      hoverEls.forEach(function(el) {
        el.addEventListener('mouseenter', function() {
          dot.classList.add('hover');
          ring.classList.add('hover');
        });
        el.addEventListener('mouseleave', function() {
          dot.classList.remove('hover');
          ring.classList.remove('hover');
        });
      });
    })();

    // ======== NAVBAR ========
    (function() {
      var navbar = document.getElementById('navbar');
      var hamburger = document.getElementById('navHamburger');
      var mobileMenu = document.getElementById('navMobileMenu');
      var navLinks = document.querySelectorAll('[data-nav]');
      var sections = ['hero','about','skills','ourWork','services','contact'];
      var lastScroll = 0;

      // Scroll spy + hide/show navbar
      window.addEventListener('scroll', function() {
        var scrollTop = window.scrollY;

        // Glassmorphism on scroll
        if (scrollTop > 60) { navbar.classList.add('scrolled'); }
        else { navbar.classList.remove('scrolled'); }

        // Hide on scroll down, show on scroll up
        if (scrollTop > lastScroll && scrollTop > 300) {
          navbar.classList.add('hidden-nav');
        } else {
          navbar.classList.remove('hidden-nav');
        }
        lastScroll = scrollTop;

        // Active link spy
        var current = '';
        for (var i = 0; i < sections.length; i++) {
          var sec = document.getElementById(sections[i]);
          if (sec && sec.getBoundingClientRect().top <= 200) {
            current = sections[i];
          }
        }
        navLinks.forEach(function(link) {
          if (link.getAttribute('data-nav') === current) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      });

      // Hamburger toggle
      hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
      });

      // Close mobile menu on link click
      mobileMenu.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
          hamburger.classList.remove('open');
          mobileMenu.classList.remove('open');
          document.body.style.overflow = '';
        });
      });
    })();

    // ======== SCROLL PROGRESS BAR ========
    window.addEventListener('scroll', function() {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var scrollPercent = (scrollTop / docHeight) * 100;
      document.getElementById('scrollProgress').style.width = scrollPercent + '%';

      // Back to top button
      var btn = document.getElementById('backToTop');
      if (scrollTop > 600) { btn.classList.add('show'); }
      else { btn.classList.remove('show'); }
    });

    document.getElementById('backToTop').addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // LED title removed

    // ======== WRAP ABOUT TEXT WORDS ========
    (function wrapWords() {
      var el = document.getElementById('aboutText');
      var html = el.innerHTML;
      var parts = html.split(/(<a[^>]*>.*?<\/a>)/gi);
      var result = '';
      parts.forEach(function(part) {
        if (part.indexOf('<a') === 0) {
          result += '<span class="word">' + part + '</span> ';
        } else {
          var words = part.trim().split(/\s+/);
          words.forEach(function(w) {
            if (w) result += '<span class="word">' + w + '</span> ';
          });
        }
      });
      el.innerHTML = result;
    })();

    // ======== INTERSECTION OBSERVER FOR ANIMATIONS ========
    var animObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.anim-fade-up, .anim-fade-down, .anim-fade-in, .anim-scale-in, .anim-clip-reveal, .anim-rotate-in, .anim-blur-in, .anim-scale-rotate').forEach(function(el) {
      animObserver.observe(el);
    });

    // ======== ABOUT WORD-BY-WORD REVEAL ========
    var wordObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var words = entry.target.querySelectorAll('.word');
          words.forEach(function(word, i) {
            setTimeout(function() {
              word.classList.add('word-visible');
            }, i * 80);
          });
          wordObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    wordObserver.observe(document.getElementById('about'));

    // ======== ORBITAL WORK SHOWCASE ========
    (function() {
      var works = [
        { num:'01', name:'Avalanche',        cat:'Gaming · Blockchain', icon:'phone',       color:'#00d4ff' },
        { num:'02', name:'Guild of Guardians',cat:'Web3 · RPG',         icon:'dashed-rect',  color:'rgba(255,255,255,0.3)' },
        { num:'03', name:'Shrapnel',          cat:'FPS · Web3',          icon:'triangle',     color:'#00f5a0' },
        { num:'04', name:'Radon Network',     cat:'DeFi · Oracle',       icon:'parallelogram',color:'#c8e600' },
        { num:'05', name:'Immutable',         cat:'NFT · L2',            icon:'dashed-rect',  color:'rgba(255,255,255,0.3)' },
        { num:'06', name:'Polygon',           cat:'Scaling · Web3',      icon:'triangle',     color:'#00d4ff' },
        { num:'07', name:'MetaMask',          cat:'Wallet · UX',         icon:'phone',        color:'rgba(255,255,255,0.3)' },
        { num:'08', name:'Axie Infinity',     cat:'GameFi · NFT',        icon:'small-rect',   color:'rgba(255,255,255,0.25)' },
        { num:'09', name:'Decentraland',      cat:'Metaverse · 3D',      icon:'triangle',     color:'#c8e600' },
        { num:'10', name:'The Sandbox',       cat:'Gaming · Metaverse',  icon:'parallelogram',color:'#00d4ff' },
        { num:'11', name:'OpenSea',           cat:'NFT · Marketplace',   icon:'lines',        color:'rgba(255,255,255,0.25)' },
        { num:'12', name:'CryptoPunks',       cat:'NFT · Collectibles',  icon:'triangle',     color:'#ff3c3c' },
        { num:'13', name:'Enjin',             cat:'Gaming · SDK',        icon:'parallelogram',color:'rgba(200,230,0,0.5)' },
      ];

      var iconSVGs = {
        'phone': function(c) {
          return '<svg viewBox="0 0 32 36" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="2" width="20" height="32" rx="3" stroke="'+c+'" stroke-width="2"/><line x1="12" y1="32" x2="20" y2="32" stroke="'+c+'" stroke-width="2" stroke-linecap="round"/></svg>';
        },
        'dashed-rect': function(c) {
          return '<svg viewBox="0 0 36 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="32" height="24" rx="3" stroke="'+c+'" stroke-width="1.5" stroke-dasharray="4 3"/></svg>';
        },
        'triangle': function(c) {
          return '<svg viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="18,3 33,29 3,29" stroke="'+c+'" stroke-width="2" fill="'+c+'" fill-opacity="0.18" stroke-linejoin="round"/></svg>';
        },
        'parallelogram': function(c) {
          return '<svg viewBox="0 0 40 28" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="10,2 38,2 30,26 2,26" stroke="'+c+'" stroke-width="2" fill="'+c+'" fill-opacity="0.15" stroke-linejoin="round"/></svg>';
        },
        'small-rect': function(c) {
          return '<svg viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="20" height="28" rx="2" stroke="'+c+'" stroke-width="1.5"/><line x1="8" y1="12" x2="20" y2="12" stroke="'+c+'" stroke-width="1" stroke-dasharray="2 2"/><line x1="8" y1="17" x2="20" y2="17" stroke="'+c+'" stroke-width="1" stroke-dasharray="2 2"/></svg>';
        },
        'lines': function(c) {
          return '<svg viewBox="0 0 36 28" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="2" y1="7"  x2="34" y2="7"  stroke="'+c+'" stroke-width="1.5" stroke-dasharray="5 3"/><line x1="2" y1="14" x2="34" y2="14" stroke="'+c+'" stroke-width="1.5" stroke-dasharray="5 3"/><line x1="2" y1="21" x2="34" y2="21" stroke="'+c+'" stroke-width="1.5" stroke-dasharray="5 3"/></svg>';
        }
      };

      var offset = 0; // rotation offset for cycling
      var topRow    = document.getElementById('orbitRowTop');
      var bottomRow = document.getElementById('orbitRowBottom');

      function makeCard(work, posAttr) {
        var card = document.createElement('div');
        card.className = 'orbit-card';
        card.setAttribute('data-pos', posAttr);
        card.setAttribute('data-name', work.name);
        card.innerHTML =
          '<div class="orbit-card-icon">' + iconSVGs[work.icon](work.color) + '</div>' +
          '<div class="orbit-card-label">WORK ' + work.num + '</div>';
        card.addEventListener('click', function() {
          document.getElementById('ourWork').scrollIntoView({ behavior: 'smooth' });
        });
        return card;
      }

      function render() {
        var total = works.length;
        topRow.innerHTML = '';
        bottomRow.innerHTML = '';

        // Top row: 7 items from offset
        for (var i = 0; i < 7; i++) {
          var idx = (offset + i) % total;
          topRow.appendChild(makeCard(works[idx], String(i)));
        }
        // Bottom row: 6 items offset by 7
        for (var j = 0; j < 6; j++) {
          var idx2 = (offset + 7 + j) % total;
          bottomRow.appendChild(makeCard(works[idx2], 'b' + j));
        }
      }

      render();

      document.getElementById('orbitPrev').addEventListener('click', function() {
        offset = (offset - 1 + works.length) % works.length;
        render();
      });
      document.getElementById('orbitNext').addEventListener('click', function() {
        offset = (offset + 1) % works.length;
        render();
      });

      // Auto-rotate every 3s
      setInterval(function() {
        offset = (offset + 1) % works.length;
        render();
      }, 3000);
    })();
    document.getElementById('demoBtn').addEventListener('click', function() {
      // Create page transition overlay
      var overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#06060e;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity 0.4s ease;';
      overlay.innerHTML = '<div style="width:60px;height:60px;border:3px solid #8a5cf6;border-radius:50%;border-top-color:transparent;animation:spin .8s linear infinite"></div>';
      var style = document.createElement('style');
      style.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
      document.head.appendChild(style);
      document.body.appendChild(overlay);
      // Fade in, then navigate
      requestAnimationFrame(function() {
        overlay.style.opacity = '1';
        setTimeout(function() { window.location.href = 'demo.html'; }, 500);
      });
    });

    // ======== COUNTER ANIMATION ========
    var counterObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var counters = entry.target.querySelectorAll('.stat-number');
          counters.forEach(function(counter) {
            var target = parseInt(counter.getAttribute('data-target'));
            var duration = 2000;
            var startTime = null;
            function animate(timestamp) {
              if (!startTime) startTime = timestamp;
              var progress = Math.min((timestamp - startTime) / duration, 1);
              var eased = 1 - Math.pow(1 - progress, 3);
              counter.textContent = Math.floor(eased * target) + '+';
              if (progress < 1) requestAnimationFrame(animate);
            }
            requestAnimationFrame(animate);
          });
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    var statsSection = document.querySelector('.stats-section');
    if (statsSection) counterObserver.observe(statsSection);

    // ======== 3D TILT CARDS ========
    (function() {
      var cards = document.querySelectorAll('.tilt-card');
      cards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
          var rect = card.getBoundingClientRect();
          var x = e.clientX - rect.left;
          var y = e.clientY - rect.top;
          var centerX = rect.width / 2;
          var centerY = rect.height / 2;
          var rotateX = ((y - centerY) / centerY) * -8;
          var rotateY = ((x - centerX) / centerX) * 8;
          card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
        });
        card.addEventListener('mouseleave', function() {
          card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
      });
    })();

    // ======== MAGNETIC BUTTONS ========
    (function() {
      var magnets = document.querySelectorAll('.magnetic-btn');
      magnets.forEach(function(btn) {
        btn.addEventListener('mousemove', function(e) {
          var rect = btn.getBoundingClientRect();
          var x = e.clientX - rect.left - rect.width / 2;
          var y = e.clientY - rect.top - rect.height / 2;
          btn.style.transform = 'translate(' + (x * 0.3) + 'px, ' + (y * 0.3) + 'px)';
        });
        btn.addEventListener('mouseleave', function() {
          btn.style.transform = 'translate(0, 0)';
        });
      });
    })();

    // ======== HORIZONTAL SCROLL ========
    (function() {
      var section = document.getElementById('horizSection');
      var track = document.getElementById('horizTrack');
      if (!section || !track) return;

      var cards = track.querySelectorAll('.horiz-card');
      var totalWidth = 0;
      cards.forEach(function(c) { totalWidth += c.offsetWidth + 40; });
      totalWidth -= 40; // remove last gap

      var scrollDistance = totalWidth - window.innerWidth + 120;
      section.style.height = scrollDistance + 'px';

      window.addEventListener('scroll', function() {
        var rect = section.getBoundingClientRect();
        var sectionTop = rect.top;
        var sectionHeight = section.offsetHeight - window.innerHeight;

        if (sectionTop <= 0 && sectionTop >= -sectionHeight) {
          var progress = Math.abs(sectionTop) / sectionHeight;
          track.style.transform = 'translateX(' + (-progress * scrollDistance) + 'px)';
        }
      });
    })();

    // ======== PARALLAX BLOBS ON SCROLL ========
    (function() {
      var blobs = document.querySelectorAll('.blob');
      window.addEventListener('scroll', function() {
        var scrollY = window.scrollY;
        blobs.forEach(function(blob, i) {
          var speed = (i + 1) * 0.03;
          blob.style.transform = 'translateY(' + (scrollY * speed) + 'px)';
        });
      });
    })();


    // ======== 3D SHOWCASE: Mouse Parallax for Device Mockups ========
    (function() {
      var parallaxEls = document.querySelectorAll('[data-parallax-3d]');
      if (!parallaxEls.length) return;
      
      document.addEventListener('mousemove', function(e) {
        var cx = (e.clientX / window.innerWidth - 0.5) * 2;
        var cy = (e.clientY / window.innerHeight - 0.5) * 2;
        
        parallaxEls.forEach(function(el) {
          var children = el.querySelectorAll('.about-laptop, .cta-phone, .floating-device');
          children.forEach(function(child, i) {
            var intensity = 5 + i * 2;
            var rx = cy * intensity * -1;
            var ry = cx * intensity;
            // Only add subtle extra tilt, don't override animations
            child.style.setProperty('--parallax-rx', rx + 'deg');
            child.style.setProperty('--parallax-ry', ry + 'deg');
          });
        });
      });
    })();

    // ======== 3D SHOWCASE: Portfolio Flip Cards ========
    (function() {
      var cards = document.querySelectorAll('.project-card');
      var isMobile = window.innerWidth < 768;
      
      cards.forEach(function(card) {
        if (isMobile) {
          // Mobile: click to flip
          card.addEventListener('click', function(e) {
            if (e.target.closest('a')) return; // Don't flip on link click
            card.classList.toggle('flip-active');
          });
        } else {
          // Desktop: hover to flip
          card.addEventListener('mouseenter', function() {
            card.classList.add('flip-active');
          });
          card.addEventListener('mouseleave', function() {
            card.classList.remove('flip-active');
          });
        }
      });
    })();

    // ======== 3D SHOWCASE: Horizontal Scroll Depth ========
    (function() {
      var horizCards = document.querySelectorAll('.horiz-card');
      if (!horizCards.length) return;
      
      function updateDepth() {
        horizCards.forEach(function(card, i) {
          var rect = card.getBoundingClientRect();
          var centerX = window.innerWidth / 2;
          var cardCenter = rect.left + rect.width / 2;
          var distance = Math.abs(cardCenter - centerX);
          var maxDist = window.innerWidth / 2;
          var normalDist = Math.min(distance / maxDist, 1);
          var z = (1 - normalDist) * 40;
          var scale = 1 - normalDist * 0.08;
          var opacity = 1 - normalDist * 0.3;
          card.style.transform = 'translateZ(' + z + 'px) scale(' + scale + ')';
          card.style.opacity = opacity;
        });
        requestAnimationFrame(updateDepth);
      }
      updateDepth();
    })();

    // === 3D MODEL VIEWER ===
    (function() {
      var projects = [
        {
          name: 'Gaming on Avalanche',
          subtitle: 'Blockchain Gaming Portal',
          tags: ['Gaming', 'Blockchain', 'Web3'],
          year: '2024',
          category: 'Web3 Gaming',
          status: 'Live',
          glb: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
          cubeFaces: ['AVAX', 'GAME', 'WEB3', 'DEFI', 'NFT', 'DAO']
        },
        {
          name: 'Guild of Guardians',
          subtitle: 'Mobile RPG with NFT Heroes',
          tags: ['Web3', 'Gaming', 'Mobile'],
          year: '2024',
          category: 'Game Design',
          status: 'Live',
          glb: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',
          cubeFaces: ['RPG', 'NFT', 'HERO', 'GUILD', 'QUEST', 'LOOT']
        },
        {
          name: 'Shrapnel',
          subtitle: 'AAA Extraction Shooter',
          tags: ['FPS', 'Web3', 'AAA'],
          year: '2025',
          category: 'FPS Game',
          status: 'Beta',
          glb: 'https://modelviewer.dev/shared-assets/models/NeilArmstrong.glb',
          cubeFaces: ['FPS', 'MOD', 'SHOOT', 'WEB3', 'UE5', 'PVP']
        },
        {
          name: 'Radon Network',
          subtitle: 'Decentralized Oracle Network',
          tags: ['DeFi', 'Network', 'Oracle'],
          year: '2025',
          category: 'DeFi',
          status: 'In Development',
          glb: 'https://modelviewer.dev/shared-assets/models/Horse.glb',
          cubeFaces: ['DATA', 'CHAIN', 'NODE', 'ORACLE', 'API', 'DEFI']
        }
      ];

      var currentIndex = 0;
      var overlay = document.getElementById('modelViewerOverlay');
      var closeBtn = document.getElementById('viewerClose');
      var prevBtn = document.getElementById('viewerPrev');
      var nextBtn = document.getElementById('viewerNext');

      function renderViewer(idx) {
        var p = projects[idx];
        currentIndex = idx;
        document.getElementById('viewerTitle').innerHTML = p.name.replace(/(\S+)$/, '<span>$1</span>');
        document.getElementById('viewerSubtitle').textContent = p.subtitle;
        document.getElementById('viewerYear').textContent = p.year;
        document.getElementById('viewerCategory').textContent = p.category;
        document.getElementById('viewerStatus').textContent = p.status;

        var tagsEl = document.getElementById('viewerTags');
        tagsEl.innerHTML = '';
        p.tags.forEach(function(t) {
          var span = document.createElement('span');
          span.textContent = t;
          tagsEl.appendChild(span);
        });

        var container = document.getElementById('viewerModelContainer');

        if (p.glb) {
          container.innerHTML = '<model-viewer src="' + p.glb + '" ' +
            'alt="3D model of ' + p.name + '" ' +
            'auto-rotate camera-controls touch-action="pan-y" ' +
            'shadow-intensity="1" shadow-softness="0.5" ' +
            'environment-image="neutral" ' +
            'style="width:100%;height:100%;background:transparent;" ' +
            'loading="eager" ' +
            'ar ar-modes="webxr scene-viewer quick-look">' +
            '<div slot="progress-bar" style="display:none;"></div>' +
            '</model-viewer>';
        } else {
          var faces = ['front','back','left','right','top','bottom'];
          var cubeHtml = '<div class="placeholder-3d">' +
            '<div class="cube-anim"><div class="cube-anim-inner">';
          for (var i = 0; i < 6; i++) {
            cubeHtml += '<div class="cube-face ' + faces[i] + '">' + p.cubeFaces[i] + '</div>';
          }
          cubeHtml += '</div></div>' +
            '<p>3D model preview for <strong style="color:var(--neon)">' + p.name + '</strong></p>' +
            '<div class="upload-hint">Add your .glb file URL to enable interactive 3D viewer</div>' +
            '</div>';
          container.innerHTML = cubeHtml;
        }

        prevBtn.style.opacity = idx === 0 ? '0.3' : '1';
        prevBtn.style.pointerEvents = idx === 0 ? 'none' : 'all';
        nextBtn.style.opacity = idx === projects.length - 1 ? '0.3' : '1';
        nextBtn.style.pointerEvents = idx === projects.length - 1 ? 'none' : 'all';
      }

      function openViewer(idx) {
        renderViewer(idx);
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }

      function closeViewer() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        var container = document.getElementById('viewerModelContainer');
        setTimeout(function() { container.innerHTML = ''; }, 500);
      }

      closeBtn.addEventListener('click', closeViewer);
      overlay.addEventListener('click', function(e) {
        if (e.target === overlay) closeViewer();
      });
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeViewer();
        if (overlay.classList.contains('active')) {
          if (e.key === 'ArrowLeft' && currentIndex > 0) renderViewer(currentIndex - 1);
          if (e.key === 'ArrowRight' && currentIndex < projects.length - 1) renderViewer(currentIndex + 1);
        }
      });
      prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) renderViewer(currentIndex - 1);
      });
      nextBtn.addEventListener('click', function() {
        if (currentIndex < projects.length - 1) renderViewer(currentIndex + 1);
      });

      // Attach click handlers to project cards
      var cards = document.querySelectorAll('.portfolio .project-card');
      cards.forEach(function(card, i) {
        // Make the "View project" and "Explore" links open the 3D viewer
        var links = card.querySelectorAll('.project-link, .flip-back-link');
        links.forEach(function(link) {
          link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            openViewer(i);
          });
        });
        // Also make the whole card clickable
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
          if (e.target.closest('.flip-back-link, .project-link')) return;
          openViewer(i);
        });
      });
    })();

    /* ============ SKILLS ORBIT: Click to pop out 3D model above ring ============ */
    (function() {
      var popup = document.getElementById('orbitPopup');
      var viewer = document.getElementById('orbitModelViewer');
      var label = document.getElementById('orbitPopupLabel');
      var closeBtn = document.getElementById('orbitPopupClose');
      var orbitItems = document.querySelectorAll('.orbit-item');
      var orbitRing = document.querySelector('.orbit-ring');
      var activeSkill = null;

      if (!popup || !viewer || !orbitItems.length || !orbitRing) return;

      var modelMap = {
        '3D':   { src: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',       orbit: '30deg 75deg 2.5m' },
        'Web3': { src: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',  orbit: '25deg 78deg 3m' },
        'UX':   { src: 'https://modelviewer.dev/shared-assets/models/NeilArmstrong.glb',    orbit: '20deg 80deg 2m' },
        'Game': { src: 'https://modelviewer.dev/shared-assets/models/Horse.glb',            orbit: '30deg 75deg 2m' },
        'AI':   { src: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',  orbit: '15deg 80deg 3m' }
      };

      function openPopup(skill) {
        var model = modelMap[skill];
        if (!model) return;
        // Pause orbit
        orbitRing.style.animationPlayState = 'paused';
        orbitItems.forEach(function(el) { el.style.animationPlayState = 'paused'; });
        // Highlight active item
        orbitItems.forEach(function(el) { el.classList.remove('active-skill'); });
        document.querySelector('.orbit-item[data-skill="' + skill + '"]').classList.add('active-skill');
        // Show popup
        label.textContent = skill;
        viewer.setAttribute('src', model.src);
        viewer.setAttribute('camera-orbit', model.orbit);
        popup.classList.add('active');
        activeSkill = skill;
      }

      function closePopup() {
        popup.classList.remove('active');
        orbitItems.forEach(function(el) { el.classList.remove('active-skill'); });
        activeSkill = null;
        // Resume orbit
        orbitRing.style.animationPlayState = '';
        orbitItems.forEach(function(el) { el.style.animationPlayState = ''; });
        setTimeout(function() { if (!popup.classList.contains('active')) viewer.removeAttribute('src'); }, 500);
      }

      orbitItems.forEach(function(item) {
        item.addEventListener('click', function(e) {
          e.stopPropagation();
          var skill = item.getAttribute('data-skill');
          if (activeSkill === skill) { closePopup(); } else { openPopup(skill); }
        });
      });

      closeBtn.addEventListener('click', function(e) { e.stopPropagation(); closePopup(); });

      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && activeSkill) closePopup();
      });
    })();