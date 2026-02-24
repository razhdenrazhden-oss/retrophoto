# RetroPhoto MVP Scaffold

This repository now contains a lightweight browser MVP implementing the requested module split:

- UI Module: Camera / Development / Gallery
- Camera Simulation Module
- Film Simulation Module
- Audio Module
- State & Storage Module (in-memory state for MVP)
- Logic Module
- Monetization / Tracking placeholder

## Run

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

## Notes

- Storage is currently in-memory and can be replaced with `localStorage` or IndexedDB in next iteration.
- Audio is synthesized WebAudio beeps as placeholder SFX.
- Development timer is simulated with queue timestamps.
