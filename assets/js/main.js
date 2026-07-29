/* ==========================================================================
   DELIVERANCE CHURCH INTERNATIONAL – LIKONI ASSEMBLY
   main.js — Phase 1 interactions
   ========================================================================== */
(function () {
  "use strict";

  /* 1. Mobile navbar hamburger toggle */
  var hamburger = document.querySelector(".hamburger");
  var mobileNav = document.querySelector(".mobile-nav");
  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", function () {
      var isOpen = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("nav-open", !isOpen);
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
      });
    });
  }

  /* 2. Navbar scroll behavior — backdrop blur + transparency past hero */
  var navbar = document.querySelector(".navbar");
  if (navbar) {
    var toggleScrolled = function () {
      navbar.classList.toggle("is-scrolled", window.scrollY > 60);
    };
    toggleScrolled();
    window.addEventListener("scroll", toggleScrolled, { passive: true });
  }

  /* 3. Smooth scroll for internal anchor links */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = anchor.getAttribute("href");
      if (targetId.length > 1) {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  /* 4. Lazy reveal for images/sections + broken-image fallback to media watermark */
  var revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealTargets.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  document.querySelectorAll(".media img").forEach(function (img) {
    img.addEventListener("error", function () {
      img.classList.add("is-broken");
    });
  });

  /* 5. Lazy-load YouTube embeds — build the iframe only once the facade is activated */
  document.querySelectorAll(".video-frame__facade").forEach(function (facade) {
    facade.addEventListener("click", function () {
      var videoId = facade.getAttribute("data-video-id");
      if (!videoId) { return; }
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1&rel=0";
      iframe.title = facade.getAttribute("data-video-title") || "DCI Likoni sermon";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      var frame = facade.closest(".video-frame");
      frame.innerHTML = "";
      frame.appendChild(iframe);
    });
  });

  /* 6. Formspree AJAX submission — no reload, inline confirmation */
  var contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = contactForm.querySelector(".form-status");
      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var originalLabel = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          if (response.ok) {
            contactForm.reset();
            if (status) {
              status.textContent = "Thank you for reaching out. We will be in touch with you soon. God bless you.";
              status.classList.add("is-visible");
            }
          } else {
            if (status) {
              status.textContent = "Something went wrong sending your message. Please try again or email hello@dci-likoni.co.ke directly.";
              status.classList.add("is-visible");
            }
          }
        })
        .catch(function () {
          if (status) {
            status.textContent = "Something went wrong sending your message. Please try again or email hello@dci-likoni.co.ke directly.";
            status.classList.add("is-visible");
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
          }
        });
    });
  }

  /* 7. Ministry card hover states — handled in CSS, no JS required */

  /* 8. Coming Soon badge pulse — handled in CSS (see .coming-soon-badge) */

  /* PHASE 2: YouTube Data API integration for automated sermon grid */
  /* PHASE 2: Mailchimp form AJAX submission */
  /* PHASE 3: Member portal authentication and dashboard loading */
})();
