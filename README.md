# Episode 5 — Template Syntax: Bindings & Render Functions

> Code for **Episode 5** of the Vue.js Arabic course by **Mahmoud Haggag**.
> One commit per scene — checkout any commit to see exactly the code that was on screen for that part of the video.

[![Vue](https://img.shields.io/badge/Vue.js-3.x-42b883?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-latest-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

▶️ **Watch the episode:** https://youtu.be/zchOCwgXhO4
📚 **Full playlist:** https://youtube.com/playlist?list=PLPcKG73SPX69C02WRzwYdDSN8T_7vXBow

---

## 🧭 Scene-to-commit map

| Scene | Topic | Commit |
|---|---|---|
| 2 | Text Interpolation — the `{{ }}` mustache | [`cd55205`](../../commit/cd55205) |
| 3 | `v-html` — render raw HTML (safe demo) | [`9ebc236`](../../commit/9ebc236) |
| 4 | `v-bind` — boolean attribute on a Save button | [`98d2cdd`](../../commit/98d2cdd) |
| 5 | Bind multiple attributes via `v-bind="obj"` | [`e7562fd`](../../commit/e7562fd) |
| 6 | Render Function with `h()` instead of a template | [`d3174b7`](../../commit/d3174b7) |

```bash
git checkout episode-5
git log --oneline                # browse scenes
git checkout <scene-commit-hash> # jump to a specific demo
git checkout episode-5           # back to the latest state (scene 6)
```

---

## 🚀 Run any scene

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

> 💡 The HEAD of `episode-5` is the scene 6 demo (render function with `h()`). To run a different scene, `git checkout <commit-hash>` from the table above, then `npm run dev` again.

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
