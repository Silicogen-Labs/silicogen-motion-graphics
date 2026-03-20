# Silicogen Origin Story — Honest Take

**Format:** Long-form YouTube (1920x1080, 30fps)
**Duration:** 60 seconds
**Tone:** Builder-to-builder, no hype

---

## The Hook (0:00–0:08)

> "Every AI coding tool ignores hardware engineers."

Not a joke. Cursor, Copilot, Claude Code — all trained on **software**. They can refactor your React component but can't read SystemVerilog.

We build chips. And for us, the AI revolution skipped the room.

---

## The Problem (0:08–0:20)

RTL engineering hasn't changed in 20 years:
- Write 500 lines of SystemVerilog
- Write 1000 lines of testbench
- Simulate for 4 hours
- Find one bug
- Repeat

Meanwhile, software engineers paste `claude, fix this` and ship in minutes.

That's not a skill gap. That's a **tooling gap**.

---

## What We Built (0:20–0:40)

Silicogen is a TUI agent that speaks **hardware**, not JavaScript.

```
$ silicogen analyze src/cpu.sv
→ Detects RV32I + M + Zicsr extensions
→ Flags timing violations before synthesis
→ Generates UVM testbench automatically
```

It doesn't just autocomplete. It **understands** pipelines, hazards, arbitration, clock domains.

Because we trained it on what matters:
- Open-source RTL (RISC-V cores, I2C controllers, crypto engines)
- EDA tool output (timing reports, synthesis logs)
- Verification failures (waveforms, assertion traces)

---

## The Result (0:40–0:52)

What used to take 4 hours now takes 18 minutes:
- **654 gates** synthesized on sky130
- **24 bugs** caught before simulation
- **Zero** manual testbench boilerplate

Not because the AI is magic. Because it finally **speaks our language**.

---

## The Close (0:52–1:00)

> "Hardware engineers don't need another chatbot."

We need tools that understand **timing constraints**, not just TypeScript types.

That's what we're building.

**silicogenai.netlify.app**

---

## Production Notes

| Element | Treatment |
|---------|-----------|
| Opening hook | Black screen, typewriter text, green cursor blink |
| Code blocks | JetBrains Mono, syntax-highlighted, cursor types live |
| Stats | CountUp animation with glow |
| Terminal scenes | Exact TUI recreation from screenshot |
| Closing | Pixel SILICOGEN logo + URL types in |

**Music:** Minimal synth / lo-fi beats underneath — present but not competing.

**Visual style:** Dark OLED background, green/cyan accents, terminal aesthetic throughout.
