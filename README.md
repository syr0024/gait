# GAIT: Legged Robot Proprioceptive State Estimation with Attention over Inertial–Leg Tokens

Project page for the paper *GAIT: Legged Robot Proprioceptive State Estimation with Attention over Inertial–Leg Tokens*
by Young-Rang Seo, Hajun Kim, Sangmin Kim, Dongyun Kang and Hae-Won Park (KAIST).

- **Paper:** https://arxiv.org/abs/2606.14160
- **Project page:** https://syr0024.github.io/gait/

The page is video-first: the supplementary video is cut into short, looping clips that play as you scroll, and the
tables and expandable supporting analyses sit at the end.

## Deploying

The site is a static page served by GitHub Pages.

1. Rename this repository to **`gait`** (Settings → General → Repository name) so the URL is `syr0024.github.io/gait/`.
   The URLs baked into `index.html` (`og:url`, `citation_*`, JSON-LD) assume that name.
2. Settings → **Pages** → Source: *Deploy from a branch*, branch `master`, folder `/ (root)`.
3. Push to `master`; the page updates within a minute or two.

`.nojekyll` is present so that GitHub Pages serves the files as-is.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```
index.html                          page content (edit this)
static/css/index.css                site styles + video grid, highlight cards, result tables
static/js/index.js                  in-view video autoplay, copy-BibTeX, scroll-to-top
static/videos/teaser.mp4            hero: trot + bound with attention visualization      (source 0:21–0:33)
static/videos/attn_{trot,bound,pace,pronk}.mp4
                                    per-gait attention weight heatmaps                   (source 3:15–3:37)
static/videos/flight_phase.mp4      pronk contact schedule, flight phase                 (source 3:37–3:46)
static/videos/flight_analysis.mp4   foot velocity / inertial attention / uncertainty     (source 3:46–4:08)
static/videos/cmp_trot.mp4          trajectory comparison, trot                          (source 1:50–2:02)
static/videos/cmp_bound.mp4         trajectory comparison, bound                         (source 2:02–2:18)
static/videos/cmp_pace_pronk.mp4    trajectory comparison, pace and pronk                (source 2:18–2:21)
static/videos/cmp_debris.mp4        debris terrain                                       (source 2:49–3:02)
static/images/posters/              poster frame for every clip
static/images/framework.png         Fig. 2 — framework overview
static/images/env_{rubber,slippery,debris}.jpg
                                    experimental environments (cropped from the original photos)
static/images/social_preview.png    1200x630 link preview image
static/images/favicon.ico           favicon
```

Clips are cropped from `Supplementary_video.mp4` (1920x1080) and re-encoded with x264 (CRF 23, no audio).
`framework.png` is extracted from the arXiv PDF at 300 dpi; the `env_*.jpg` terrain photos are cropped from the
original 4000x3000 shots to the same framing as Fig. 3 of the paper.

## Remaining TODOs

Search `index.html` for `TODO`:

- Replace the disabled **Code (Coming Soon)** button with the repository link once the implementation is released.
- Optionally add Twitter handles for the link preview.

## Acknowledgments

Built with the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template),
adopted from the [Nerfies](https://nerfies.github.io/) project page.

## Website License

<a rel="license" href="http://creativecommons.org/licenses/by-sa/4.0/"><img alt="Creative Commons License" style="border-width:0" src="https://i.creativecommons.org/l/by-sa/4.0/88x31.png" /></a><br />This work is licensed under a <a rel="license" href="http://creativecommons.org/licenses/by-sa/4.0/">Creative Commons Attribution-ShareAlike 4.0 International License</a>.

## Final-revision content update (2026-11-26)

The page now summarizes supporting experiments from the submitted revision response without publishing the
private review letter. The abstract, gait ablation, and state-estimation summary are aligned with
`Submission/26-3248_02_MS.pdf` in the parent workspace. Additional results come from response comments
1.3–1.6, 3.2–3.7, and 9.4 (Table R13). The accepted status is based on the author's confirmation.

For review notes, numerical provenance, and remaining tasks, see `../FINAL_REVISION_TODO.md`.
The existing video assets and preprint links remain; confirm their consistency with the final submission
and verify the live project URL before adding it to the manuscript.

Attention clips now begin with a 2.5-second original grey contact-pattern diagram extracted from the supplementary video at 3:05, followed by the existing attention clip. Original clips are preserved in ../Video_Backup/attention_before_gait_intro/. Posters match the new opening frames.

The four attention clips preserve the original 30000/1001 fps playback speed. All are trimmed to the shortest original clip (116 frames), preceded by a 75-frame diagram: 191 frames / 6.373033 s total. No speed adjustment is applied. Group playback waits for all clips and uses a shared clock while visible.

Pace/pronk comparison repaired: left source 2:18.5–2:26.5, right source 2:28.5–2:36.5, composited side by side for 8 seconds at original 1x speed. This replaces the short source clip that held pronk stationary.
