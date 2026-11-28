---
title: 'Neutron & Synchrotron Technique Map'
date: 2026-11-28
design:
  css_class: emp-demo-page
summary: 'A schematic taiji map of the neutron and synchrotron techniques used in the lab: ten techniques arranged on the two halves of a yin-yang, each one linking to its Wikipedia entry.'
---

<p class="emp-about-body">The two faces of the same facility. Everything the lab does falls into one
of two families — <strong>neutron</strong> techniques, which look at the magnetic and nuclear
structure of matter, and <strong>synchrotron</strong> techniques, which look at its chemical and
electronic structure. The map below draws them as a single taiji: the dark half carries the neutron
techniques, the light half the synchrotron ones, and each of the ten glowing points is one
technique, linked to its Wikipedia entry.</p>

<iframe class="emp-demo-frame"
        src="{{< demourl "techniques/taiji_cloud_demo.html" >}}"
        title="Neutron &amp; synchrotron technique map"
        loading="lazy"></iframe>

<p class="emp-demo-actions">
  <a class="emp-cta" href="{{< demourl "techniques/taiji_cloud_demo.html" >}}" target="_blank" rel="noopener">Open the map in a new tab</a>
</p>

<p class="emp-demo-hint">The frame above is the real thing, not a recording. Drag the taiji to turn
it, scroll to zoom, hover a point to read its full name, and click it to jump to the Wikipedia
article. The five matched pairs — ND with XRD, QENS with XAS, NPDF with XPDF, NI with XCT and SANS
with SAXS — sit opposite each other, because each neutron technique has a synchrotron counterpart
that measures the same physics with a different probe.</p>

<details class="emp-accordion" open>
<summary><h2 id="what-you-are-looking-at">What you are looking at</h2></summary>

<div class="emp-accordion__body">

The ten points are the techniques the lab actually uses, split by the kind of probe:

| Half | Techniques |
| --- | --- |
| **Neutron (dark)** | Neutron diffraction (ND) · Pair distribution function (NPDF) · Neutron imaging (NI) · Quasielastic neutron scattering (QENS) · Small-angle neutron scattering (SANS) |
| **Synchrotron (light)** | X-ray diffraction (XRD) · Pair distribution function (XPDF) · X-ray absorption spectroscopy (XAS) · X-ray computed tomography (XCT) · Small-angle X-ray scattering (SAXS) |

The map is a schematic, not a taxonomy: NPDF and XPDF are the same measurement performed with a
neutron beam and with X-rays, so they are deliberately listed as two entries pointing at the same
underlying idea.

</div>
</details>

<details class="emp-accordion">
<summary><h2 id="using-the-map">Using the map</h2></summary>

<div class="emp-accordion__body">

1. Drag anywhere on the taiji to rotate it; the map turns slowly on its own when left alone.
2. Scroll to zoom in and out — the point labels step down through three levels (full name, reduced
   name, acronym) so they stay readable at any size.
3. Hover a point to read the full technique name; click it to open the corresponding Wikipedia
   article.
4. Use the controls at the top to switch language, point-cloud density, outline lines, glow and the
   light/dark colour scheme.

</div>
</details>

<details class="emp-accordion">
<summary><h2 id="technical-notes">Technical notes</h2></summary>

<div class="emp-accordion__body">

The map is a single self-contained page: Three.js, OrbitControls and Vue are all served from the
site itself, with no external requests. The point cloud is roughly 26,000 points shaped into a
lens — thicker in the middle, thinner towards the rim — and coloured by the same yin-yang
predicate that draws the S-shaped boundary, so the pattern is identical in the projection and in
the geometry. All ten Wikipedia links were checked against the MediaWiki API.

</div>
</details>
