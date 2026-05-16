# Episode 3 — Application Instance (`mount`, `unmount`, `config`)

> Code for **Episode 3** of the Vue.js Arabic course by **Mahmoud Haggag**.
> One commit per scene — checkout any commit to see exactly the code that was on screen for that part of the video.

[![Vue](https://img.shields.io/badge/Vue.js-3.x-42b883?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-latest-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

▶️ **Watch the episode:** https://youtu.be/pVV8Q0jC0gA
📚 **Full playlist:** https://youtube.com/playlist?list=PLPcKG73SPX69C02WRzwYdDSN8T_7vXBow

---

## 🧭 Scene-to-commit map

| Scene | Topic | Commit |
|---|---|---|
| 2 | Introduce the Application Instance (`const app = createApp(...)`) | [`7742538`](../../commit/7742538) |
| 3 | `mount()` + `unmount()` with an inline counter | [`7b1ed08`](../../commit/7b1ed08) |
| 4 | `onUnmount()` — cleanup `setInterval` and avoid memory leaks | [`c326a89`](../../commit/c326a89) |
| 5 | `app.version` + global `app.config.errorHandler` | [`ad0a4d8`](../../commit/ad0a4d8) |
| 6 | Two independent Vue apps on the same page | [`bee3076`](../../commit/bee3076) |

```bash
git checkout episode-3
git log --oneline                # browse scenes
git checkout <scene-commit-hash> # jump to a specific demo
git checkout episode-3           # back to the latest state (scene 6)
```

---

## 🚀 Run any scene

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

> 💡 The HEAD of `episode-3` is the scene 6 demo (two widgets). To run a different scene, `git checkout <commit-hash>` from the table above, then `npm run dev` again.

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
