// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.createur-quantique-formation.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.createur-quantique-formation.com/","title_tag":"Thérapies vibratoires, ascension vibratoire | Académie Internationale du Créateur Quantique","meta_description":"Devenez thérapeute énergétique et praticien SOLARIS avec la Méthode EVOCQ. Formations en thérapies vibratoires, énergétiques quantiques et accompagnement spirituel."},{"page_url":"https://www.createur-quantique-formation.com/formation-therapie-vibration-quantique-muriel-gaillard","title_tag":"Thérapies vibratoires, Méthode EVOCQ | Académie Internationale du Créateur Quantique","meta_description":"Découvrez l’histoire de l’Académie et la Méthode EVOCQ : thérapies vibratoires, intelligence de la Lumière, cristal lémurien et éveil de conscience avec Muriel Gaillard."},{"page_url":"https://www.createur-quantique-formation.com/solaris-formation-therapeute-energetique-ere-verseau","title_tag":"Formation thérapeute énergétique, praticien SOLARIS | Académie Internationale du Créateur Quantique","meta_description":"Protecteurs de la Terre et du Vivant : formation thérapeute énergétique SOLARIS, ascension vibratoire et accompagnement spirituel vers l’ère du Verseau."},{"page_url":"https://www.createur-quantique-formation.com/offres-formation-therapeutes-guides-quantique-spirituel","title_tag":"Formation thérapeute énergétique, énergétiques quantiques | Académie Internationale du Créateur Quantique","meta_description":"Offres de formation thérapeute énergétique et praticien SOLARIS : mentorat, université libre, thérapies vibratoires et énergétiques quantiques pour l’éveil de conscience."},{"page_url":"https://www.createur-quantique-formation.com/praticien-solaris-formation-therapie-quantique-eveil-conscience","title_tag":"Praticien SOLARIS, thérapies vibratoires | Académie Internationale du Créateur Quantique","meta_description":"Trajectoire Praticien SOLARIS Cristal Pro : devenez praticien des thérapies vibratoires et solaires et guide d’ascension vibratoire et d’accompagnement spirituel."},{"page_url":"https://www.createur-quantique-formation.com/modules-formation-eveil-conscience-quantique","title_tag":"Éveil de conscience, énergétiques quantiques | Académie Internationale du Créateur Quantique","meta_description":"Modules d’enseignement spirituel, énergétique et quantique sur l’éveil de conscience, l’ascension vibratoire et les thérapies vibratoires et solaires."},{"page_url":"https://www.createur-quantique-formation.com/mentorat-guidance-developpement-spirituel-ame","title_tag":"Accompagnement spirituel, ascension vibratoire | Académie Internationale du Créateur Quantique","meta_description":"Mentorat individuel multidimensionnel : accompagnement spirituel, ascension vibratoire, thérapies vibratoires et découverte de votre mission d’âme."},{"page_url":"https://www.createur-quantique-formation.com/presentiels-therapies-vibratoires-pratiques-energetiques-quantiques-muriel-gaillard","title_tag":"Thérapies vibratoires, énergétiques quantiques | Académie Internationale du Créateur Quantique","meta_description":"Stages en présentiel : pratiques énergétiques quantiques, thérapies vibratoires, cristal lémurien et formation praticien SOLARIS selon la Méthode EVOCQ."},{"page_url":"https://www.createur-quantique-formation.com/communauté-enfants-soleil-âme-famille-amour-lumière","title_tag":"Ascension vibratoire, éveil de conscience | Académie Internationale du Créateur Quantique","meta_description":"Communauté Enfants Soleil : méditations quantiques, ascension vibratoire, éveil de conscience et intelligence de la Lumière pour impacter le collectif."}],"keywords":["thérapies vibratoires","formation thérapeute énergétique","ascension vibratoire","praticien SOLARIS","méthode EVOCQ","accompagnement spirituel","énergétiques quantiques","éveil de conscience","intelligence de la lumière","cristal lémurien"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.createur-quantique-formation.com/#organization",
  "name": "Acad\u00e9mie Internationale du Cr\u00e9ateur Quantique",
  "url": "https://www.createur-quantique-formation.com/",
  "description": "Acad\u00e9mie de formation SOLARIS pour praticiens des th\u00e9rapies vibratoires et solaires : mentorat individuel, communaut\u00e9 Enfants Soleil, universit\u00e9 libre et stages pr\u00e9sentiels pour devenir th\u00e9rapeute \u00e9nerg\u00e9tique et guide en \u00e9veil de conscience.",
  "logo": {
    "@type": "ImageObject",
    "url": "https://static.wixstatic.com/media/ffd083_a3d674cc773f4a498cc676154920a082~mv2.png/v1/fill/w_227,h_183,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ffd083_a3d674cc773f4a498cc676154920a082~mv2.png"
  },
  "image": [
    "https://static.wixstatic.com/media/ffd083_a3d674cc773f4a498cc676154920a082~mv2.png/v1/fill/w_227,h_183,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ffd083_a3d674cc773f4a498cc676154920a082~mv2.png",
    "https://static.wixstatic.com/media/ffd083_513c4b6632854b25975a869abe41a9c7~mv2.png/v1/fill/w_963,h_663,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/ffd083_513c4b6632854b25975a869abe41a9c7~mv2.png"
  ],
  "telephone": "+33-6-59-42-11-67",
  "email": "muriel.gaillard@createur-quantique-formation.com",
  "address": {
    "@type": "PostalAddress",
    "postalCode": "64310",
    "addressLocality": "Saint-P\u00e9e-sur-Nivelle",
    "addressCountry": "FR"
  },
  "founder": {
    "@type": "Person",
    "name": "Muriel Gaillard"
  },
  "foundingDate": "2025",
  "sameAs": [
    "https://www.createur-quantique-formation.com/",
    "https://www.createur-quantique-formation.com/quality_auto/ce6ec7c11b174c0581e20f42bb865ce3.png",
    "https://www.createur-quantique-formation.com/quality_auto/8efda6398c724b5ea342287bfe3f5ed0.png",
    "https://www.createur-quantique-formation.com/quality_auto/71ac09a5a92848cc943bf2ca2a09a6d0.png"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+33-6-59-42-11-67",
    "contactType": "customer support",
    "areaServed": "FR",
    "availableLanguage": [
      "fr",
      "en"
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
