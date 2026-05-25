# Episode 10 — Less Common Directives (`v-text`, `v-pre`, `v-once`, `v-memo`, `v-cloak`)

> Code for **Episode 10** of the Vue.js Arabic course by **Mahmoud Haggag**.
> One commit per scene — checkout any commit to see exactly the code that was on screen for that part of the video.

[![Vue](https://img.shields.io/badge/Vue.js-3.x-42b883?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-latest-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

▶️ **Watch the episode:** https://youtu.be/AXB5oQ1wZuk
📚 **Full playlist:** https://youtube.com/playlist?list=PLPcKG73SPX69C02WRzwYdDSN8T_7vXBow

---

## 🧭 Scene-to-commit map

| Scene | Topic | Commit |
|---|---|---|
| 2 | `v-text` overwrites `textContent` vs mustache partial update | [`15f2704`](../../commit/15f2704) |
| 3 | `v-pre` skips Vue compilation for the element | [`d0bd7c8`](../../commit/d0bd7c8) |
| 4 | `v-once` renders the element only once | [`9e70514`](../../commit/9e70514) |
| 5 | `v-memo` skips re-render unless deps change | [`68c8fdf`](../../commit/68c8fdf) |
| 6 | `v-cloak` CDN-only demo — before/after side by side | [`469158e`](../../commit/469158e) |

```bash
git checkout episode-10
git log --oneline                # browse scenes
git checkout <scene-commit-hash> # jump to a specific demo
git checkout episode-10          # back to the latest state (scene 6)
```

---

## 🚀 Run any Vite scene (2 → 5)

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

> 💡 The HEAD of `episode-10` is the scene 6 demo. To run a different Vite scene, `git checkout <commit-hash>` from the table above, then `npm run dev` again.

## 🌐 Run scene 6 (v-cloak — CDN only)

`v-cloak` is only meaningful when Vue is loaded from a CDN (no build step), so it lives in `cdn-demo/` as standalone HTML files. Open them directly in your browser:

```bash
open cdn-demo/without-v-cloak.html   # see the {{ msg }} flash
open cdn-demo/with-v-cloak.html      # element stays hidden until Vue mounts
```

The `setTimeout` delay of 1.5s simulates a slow CDN load so the difference is visible.

---

## 👨‍💻 Author

**Mahmoud Haggag** — Senior Full Stack Software Engineer

| Channel | Link |
|---|---|
| ▶️ YouTube | [@codezchannel](https://www.youtube.com/@codezchannel) |
| 💼 LinkedIn | [mahmoudhaggag641](https://linkedin.com/in/mahmoudhaggag641) |
| 💻 GitHub | [mahmoudhaggag641](https://github.com/mahmoudhaggag641) |
| 🌐 Portfolio | [mahmoudhaggag](https://mahmoudhaggag.vercel.app) |

---

## 📄 License

[MIT](LICENSE)
