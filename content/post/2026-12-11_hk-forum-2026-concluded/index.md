---
title: "2026 Hong Kong Forum on Neutron Scattering Concludes Successfully"
date: "2026-12-11"
aliases:
  - /post/2026-12-19_hk-forum-2026-concluded/
tags: ["forum", "neutron"]
featured: false
summary: "The 2026 Hong Kong Forum on Neutron Scattering was held from 7 to 11 December 2026 at CityUHK, gathering 15 invited speakers from six countries to discuss energy materials and applications."
image:
  filename: image1.jpg
  focal_point: 'center'
---

<!--more-->

<style>
/* Photo gallery for the 2026 forum wrap-up post.
   The photos start as a fanned pile of cards (the first photo is the
   cover); clicking the pile unfolds them into a grid where the cover
   photo spans the full width and the rest sit below it. Every tile
   comes from Hugo Blox's "figure" shortcode, which emits
   <figure><div class="d-flex…"><div class="w-100"><img srcset=…></div></div>
   <figcaption>. The flex wrapper is flattened here and the <img> is
   cropped with object-fit, so every tile keeps the same shape. */
.forum-gallery {
  --card-w: min(360px, 80%);
  --step: 46px;
  display: flex;
  align-items: flex-start;
  padding: 1.5rem 0.6rem 1.6rem;
  min-height: 265px;
  margin: 1.75rem 0 0;
  cursor: pointer;
  user-select: none;
}

.forum-gallery figure {
  flex: 0 0 auto;
  width: var(--card-w);
  margin: 0 0 0 calc(-1 * var(--step));
  padding: 0.45rem 0.45rem 0;
  background: #fff;
  border-radius: 0.45rem;
  box-shadow: 0 4px 16px rgba(20, 28, 36, 0.18);
  transform: rotate(var(--rot, 0deg));
  transform-origin: 50% 100%;
  z-index: calc(60 - var(--i, 0));
  transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.3, 1),
              margin 0.45s cubic-bezier(0.2, 0.7, 0.3, 1),
              box-shadow 0.3s;
}

.forum-gallery figure:first-child {
  margin-left: 0;
}

.forum-gallery figure > div {
  display: block;
}

.forum-gallery figure img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
  border-radius: 0.3rem;
  background: #eceff3;
}

.forum-gallery figcaption {
  margin-top: 0.4rem;
  font-size: 0.82rem;
  line-height: 1.35;
  color: #5a6570;
  text-align: left;
  opacity: 0;
  transition: opacity 0.3s 0.15s;
}

.forum-gallery:hover figure {
  transform: rotate(0deg) translateY(-0.35rem);
}

.forum-gallery:hover figure:first-child {
  transform: rotate(0deg) translateY(-0.6rem);
}

.forum-gallery:hover figcaption {
  opacity: 0.35;
}

/* unfolded: the cover photo spans the full width, the rest sit in a
   three-column grid below it */
.forum-gallery.is-open {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.1rem;
  padding: 0.4rem 0 1rem;
  min-height: 0;
  margin-bottom: 1.5rem;
  cursor: default;
}

.forum-gallery.is-open figure {
  width: auto;
  margin: 0;
  transform: none;
  animation: forumGalleryRise 0.55s cubic-bezier(0.2, 0.7, 0.3, 1) both;
  animation-delay: calc(var(--i, 0) * 55ms);
}

.forum-gallery.is-open figure:first-child {
  grid-column: 1 / -1;
}

.forum-gallery.is-open figure:first-child img {
  aspect-ratio: 21 / 9;
}

.forum-gallery.is-open figcaption {
  opacity: 1;
  text-align: center;
}

.forum-gallery.is-open figure:first-child figcaption {
  text-align: left;
}

.forum-gallery.is-open figure:hover {
  transform: translateY(-0.35rem);
  box-shadow: 0 12px 28px rgba(20, 28, 36, 0.24);
  z-index: 3;
}

@keyframes forumGalleryRise {
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to   { opacity: 1; transform: none; }
}

.forum-gallery-hint {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  color: #6b7580;
  margin: 0 0 2rem;
}

.forum-gallery-hint::before {
  content: "";
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: #c8d0d6;
}

@media (max-width: 768px) {
  .forum-gallery {
    --card-w: min(300px, 86%);
    padding: 1rem 0.3rem 1.2rem;
  }

  .forum-gallery.is-open {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.8rem;
  }
}
</style>

The 2026 Hong Kong Forum on Neutron Scattering: **Energy Materials and Applications** was held from **7 to 11 December 2026** at **Eminence Galaxy, Room 11-231, Lau Ming Wai Academic Building, City University of Hong Kong**. Fifteen invited speakers from Brazil, Saudi Arabia, the Netherlands, the United Kingdom, Spain and China presented their latest work on neutron and synchrotron scattering for energy materials.

## Scientific programme

Talks ran across three full days and covered the whole energy-materials toolbox: battery cathodes and electrolytes, catalysis and reaction mechanisms, hydrogen storage and neutron moderation, nuclear structural materials, and the new synchrotron and neutron instrumentation built for them. Highlights included the general-purpose powder diffractometer at the China Spallation Neutron Source, the high-resolution TREND diffractometer, operando and in-situ studies of sodium-ion and lithium-rich cathodes, and neutron scattering of coupled spin, lattice and charge order in multiferroics.

The meeting also carried the social programme that has become a fixture of the forum: a lab tour of the JC STEM Lab of Energy and Materials Physics, an excursion to Lamma Island with a seafood dinner, and an optional tour to the China Spallation Neutron Source by request.

## Invited speakers

1. [**Prof. Eduardo Granado Monteiro da Silva**](https://sites.ifi.unicamp.br/egranado/en/) — University of Campinas (UNICAMP), Brazil
2. [**Prof. Yoji Kobayashi**](https://www.kaust.edu.sa/en/study/faculty/yoji-kobayashi) — KAUST, Saudi Arabia
3. [**Prof. Lars Bannenberg**](https://www.tudelft.nl/en/staff/l.j.bannenberg/) — Delft University of Technology, Netherlands
4. [**Dr. James Steele**](https://www.materials.ox.ac.uk/people/james-steele) — University of Oxford, United Kingdom
5. [**Dr. Maha Ismail**](https://cicenergigune.com/en/maha-ismail) — CIC energiGUNE, Spain
6. [**Prof. Yandong Wang**](https://faculty.ustb.edu.cn/YandongWang/zh_CN/jsxx/91939/jsxx/jsxx.htm) — University of Science and Technology Beijing, China
7. [**Prof. Bing Li**](http://www.imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068501.html) — Institute of Metal Research, CAS, China
8. [**Prof. Lunhua He**](https://people.ucas.ac.cn/~0004064) — China Spallation Neutron Source (CSNS), Institute of Physics, CAS, China
9. [**Prof. Ping Miao**](https://people.ucas.ac.cn/~pingmiao) — China Spallation Neutron Source (CSNS), Institute of High Energy Physics, CAS, China
10. [**Prof. Xunxiang Hu**](https://physics.scu.edu.cn/info/1029/3608.htm) — Sichuan University, China
11. [**Prof. Wang Hay Kan**](https://people.ucas.ac.cn/~jianhx) — China Spallation Neutron Source (CSNS), Institute of High Energy Physics, CAS, China
12. [**Prof. Xinhui Lu**](https://wp.phy.cuhk.edu.hk/teaching-staff/lu-xinhui/) — The Chinese University of Hong Kong, Hong Kong SAR
13. [**Prof. Qi Liu**](https://www.jclabemp.hk/author/qiliu/) — City University of Hong Kong, Hong Kong SAR
14. **Dr. Jiasen Guo** — City University of Hong Kong, Hong Kong SAR
15. **Prof. Zonghai Chen** — Beijing University of Technology, China

## Photo gallery

<div class="forum-gallery" id="forum-gallery">

{{< figure src="image1.jpg" caption="Participants seated in the Eminence Galaxy meeting room at CityUHK" >}}

{{< figure src="image2.jpg" caption="Prof. Wen Yin introducing the IHEP and CSNS facilities at the opening of the forum" >}}

{{< figure src="image3.jpg" caption="Introducing the invited speakers" >}}

{{< figure src="image4.jpg" caption="Delegates attending the invited talks" >}}

{{< figure src="image5.jpg" caption="Invited talk on hydrogen absorption in yttrium hydride" >}}

{{< figure src="image6.jpg" caption="Coffee break and informal discussion" >}}

{{< figure src="image7.jpg" caption="Forum dinner with speakers and invited guests" >}}

{{< figure src="image8.jpg" caption="Questions from the audience during the discussion session" >}}

{{< figure src="image9.jpg" caption="A participant raising a question during the discussion session" >}}

{{< figure src="image10.jpg" caption="Group photo of forum participants" >}}

{{< figure src="image11.jpg" caption="Group photo during the Lamma Island excursion" >}}

{{< figure src="image12.jpg" caption="Seafood dinner on Lamma Island with forum participants" >}}

</div>
<div class="forum-gallery-hint">12 photos — click the pile to expand</div>

## Acknowledgement

The forum was hosted by **Prof. Yang Ren** (City University of Hong Kong) and **Prof. Wen Yin** (CSNS), and organised by the **Centre for Neutron Scattering** at CityUHK. It was supported by the University Grants Committee (UGC) and the Research Grants Council (RGC) of the Hong Kong Special Administrative Region, China.

We thank all the speakers, chairs and participants who travelled to Hong Kong, and the organising team for a successful meeting.

The full programme, the speaker list and the registration details remain available on the [forum page]({{< ref "event/conference_2026-12-07_2026-hong-kong-forum-on-neutron-scattering-energy-materials-and-applications" >}}).

<script>
(function () {
  var gallery = document.getElementById('forum-gallery');
  if (!gallery) { return; }

  /* The pile has to stay inside the column no matter how many photos
     are added: the visible strip of each card shrinks as the count
     grows, and the card itself shrinks if even that is not enough. */
  function layoutPile() {
    var figures = gallery.querySelectorAll('figure');
    var n = figures.length;
    if (!n) { return; }
    var narrow = window.matchMedia('(max-width: 768px)').matches;
    var w = gallery.clientWidth - 48;
    var cardMax = narrow ? 300 : 360;
    var revealMax = narrow ? 34 : 46;
    var revealMin = 8;
    var tilts = [-5, 4, -3, 5, -2.5, 3];
    var card = Math.min(cardMax, w * (narrow ? 0.8 : 0.42));
    var reveal = n > 1 ? Math.min(revealMax, (w - card) / (n - 1)) : revealMax;
    reveal = Math.max(revealMin, reveal);
    if (card + (n - 1) * reveal > w) {
      card = Math.max(120, w - (n - 1) * reveal);
    }
    gallery.style.setProperty('--card-w', card.toFixed(1) + 'px');
    gallery.style.setProperty('--step', (card - reveal).toFixed(1) + 'px');
    for (var i = 0; i < n; i++) {
      figures[i].style.setProperty('--i', i);
      figures[i].style.setProperty('--rot', (i === 0 ? 0 : tilts[i % 6]) + 'deg');
    }
  }

  layoutPile();
  window.addEventListener('resize', function () {
    if (!gallery.classList.contains('is-open')) { layoutPile(); }
  });

  gallery.addEventListener('click', function (e) {
    if (!gallery.classList.contains('is-open')) {
      /* first click unfolds the pile; swallow it so the cover photo
         does not jump straight into the lightbox */
      e.stopPropagation();
      e.preventDefault();
      gallery.classList.add('is-open');
      return;
    }
    /* unfolded: a click on a photo opens the lightbox, a click on a
       caption or on the background folds the pile back up */
    if (e.target.closest('img')) { return; }
    gallery.classList.remove('is-open');
  }, true);
})();
</script>
