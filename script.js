(function () {
  "use strict";
  var S = window.SITE || {};
  var $all = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var hasValue = function (v) {
    return Array.isArray(v) ? v.length > 0 : Boolean(v);
  };

  // --- Fill in text from config.js ---
  $all("[data-bind]").forEach(function (el) {
    var v = S[el.getAttribute("data-bind")];
    if (typeof v === "string") el.textContent = v;
  });
  $all("[data-show-if]").forEach(function (el) {
    el.hidden = !hasValue(S[el.getAttribute("data-show-if")]);
  });
  $all("[data-tel]").forEach(function (a) { a.href = "tel:" + S.phoneDial; });
  $all("[data-mail]").forEach(function (a) { a.href = "mailto:" + S.email; });
  $all("[data-fb]").forEach(function (a) { a.href = S.facebookUrl; });

  var markSrc = S.logoMarkSrc || S.logoSrc;
  if (markSrc) {
    var brand = document.getElementById("brand");
    var logo = document.createElement("img");
    logo.src = markSrc;
    logo.alt = S.name;
    logo.className = "brand-logo";
    brand.textContent = "";
    brand.appendChild(logo);
  }
  var footerLogo = document.getElementById("footer-logo");
  if (S.logoSrc) {
    footerLogo.src = S.logoSrc;
    footerLogo.alt = S.name + " — " + S.tagline;
    footerLogo.hidden = false;
  }

  document.getElementById("preview-ribbon").hidden = !S.isPreview;
  document.getElementById("year").textContent = new Date().getFullYear();

  // --- Gallery & reviews (rendered only when supplied) ---
  var gallery = document.getElementById("gallery");
  (S.gallery || []).forEach(function (item) {
    var fig = document.createElement("figure");
    var img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption || "Completed project";
    img.loading = "lazy";
    fig.appendChild(img);
    if (item.caption) {
      var cap = document.createElement("figcaption");
      cap.textContent = item.caption;
      fig.appendChild(cap);
    }
    gallery.appendChild(fig);
  });

  var reviewList = document.getElementById("review-list");
  (S.reviews || []).forEach(function (r) {
    var card = document.createElement("figure");
    card.className = "review";
    var q = document.createElement("blockquote");
    q.textContent = r.quote;
    var who = document.createElement("figcaption");
    who.textContent = r.name + (r.job ? " — " + r.job : "");
    card.appendChild(q);
    card.appendChild(who);
    reviewList.appendChild(card);
  });

  // --- Mobile nav ---
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");
  var setNav = function (open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", function () {
    setNav(!nav.classList.contains("open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setNav(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });

  // --- Quote form: validates, then opens a pre-filled email ---
  var form = document.getElementById("quote-form");
  var status = document.getElementById("form-status");

  var setError = function (name, on) {
    var field = form.elements[name];
    var msg = form.querySelector('[data-error-for="' + name + '"]');
    field.setAttribute("aria-invalid", String(on));
    msg.classList.toggle("show", on);
  };

  var checks = {
    name: function (v) { return v.trim().length > 1; },
    phone: function (v) { return v.replace(/\D/g, "").length >= 7; },
    details: function (v) { return v.trim().length > 5; },
  };

  Object.keys(checks).forEach(function (name) {
    form.elements[name].addEventListener("input", function () {
      if (checks[name](this.value)) setError(name, false);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    Object.keys(checks).forEach(function (name) {
      var ok = checks[name](form.elements[name].value);
      setError(name, !ok);
      if (!ok && !firstBad) firstBad = form.elements[name];
    });
    if (firstBad) {
      firstBad.focus();
      status.textContent = "";
      return;
    }

    var services = $all('input[name="service"]:checked', form).map(function (c) {
      return c.value;
    });
    var val = function (n) { return form.elements[n].value.trim(); };
    var lines = [
      "Name: " + val("name"),
      "Phone: " + val("phone"),
      val("location") ? "Job location: " + val("location") : null,
      services.length ? "Type of work: " + services.join(", ") : null,
      val("timing") ? "Timing: " + val("timing") : null,
      "",
      "Job details:",
      val("details"),
    ].filter(function (l) { return l !== null; });

    var subject = "Quote request — " + val("name");
    window.location.href =
      "mailto:" + S.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));

    status.textContent =
      "Your email app should now be open with the request ready — just press send. " +
      "Nothing opened? Call " + S.phoneDisplay + " instead.";
  });
})();
