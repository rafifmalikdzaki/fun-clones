# 2. Measure before styling

At 1024 × 752, the reference has about 22 px of gray around the window, a 200 px sidebar, a 50 px header and a 532 px composer. The greeting is centered in the **remaining column**, not the viewport.

**Type it.** Replace the heading in `Ask` with a `.frame` div containing `aside` and `main`. Put `header` and a `.workspace` div inside `main`. Give `.workspace` two children: `.center` containing the greeting and a placeholder textarea, and `.templates` containing two buttons. Create `src/style.css` and import it from `main.tsx`.

```css
* { box-sizing: border-box; }
body { margin: 0; background: #dedede; }
#root { height: 100dvh; padding: 22px; }
.frame { display: flex; height: 100%; background: white; overflow: hidden; border-radius: 12px; }
aside { flex: 0 0 200px; border-right: 1px solid #eee; }
main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
header { min-height: 50px; }
.workspace { flex: 1; display: flex; flex-direction: column; align-items: center; overflow: auto; }
.center { width: min(532px, 100%); margin: auto 0; }
```

**Hint.** Give each container a temporary outline. Remove `margin: auto 0` and observe where the spare vertical space goes. Restore it. Add a two-column grid for templates and switch to one column below 540 px. Hide the rail below 800 px for now.

**Checkpoint.** At desktop width the greeting's center is near x=612. At 375 px the page doesn't scroll sideways. Replace fixed sizes with `rem` using the reference root size, then compare [style.css](../src/style.css). [Next: components](03-components.md).
