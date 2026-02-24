# RetroPhoto MVP Scaffold

Updated browser MVP implementing requested modules with lens-aware capture flow.

- UI Module: Camera / Development / Gallery
- Camera Simulation: capture, lens (FOV/DoF), focus/exposure, flash
- Film Simulation: color curves, grain/noise, lens-dependent defects/leaks, white frame
- Audio Module: shutter, aperture clicks, lens change click, flash
- State & Storage: LocalStorage persistence, daily shot counter reset, development queue
- Logic: timer processing, shot limiting, lens effects + metadata handling
- Tracking: analytics placeholder

## Run

```bash
python3 -m http.server 4173 --bind 0.0.0.0
# then open http://localhost:4173
```
