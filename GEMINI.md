# Project Rules & Instructions

## Git Push Protocol
- **NEVER execute `git push` unless the user explicitly and directly instructs to push** (e.g., "push to git", "push to web", "git push").
- All modifications, builds, tests, and commits must remain strictly local until explicit permission to push is given by the user.

## Terminology Protocol
- **"Publication"** is strictly reserved for peer-reviewed journal articles only.
- **"Conferences"** are categorized strictly as Conferences / Conference Proceedings.
- **"Ph.D. Thesis"** is categorized strictly as Ph.D. Thesis / Doctoral Dissertation and must never be referred to as a publication.
- Quantum Computing / Algorithms and Structural Graph Theory (Havel's Conjecture / 2-Caterpillar Embeddings) must be kept strictly separated into distinct divisions.

## Biometric Voice Profile & Audio Synthesis Protocol
- **Authentic Voice Master**: `D:\My_Homepage\My_Resources\My Voice\Extracted_Voice.wav` (122.12s continuous clean master speech, 24 kHz Mono).
- **Curated Reference Speech Library**: `D:\My_Homepage\My_Resources\AI_Biometric_Profile\Voice_Profile\reference_speech_samples\`
  - Paired transcripts & contexts: `reference_speech_samples\reference_transcripts.json`
  - Specialized topic clips available for linear algebra, formal matrix definition, pivot selection, row replacement, and contiguous memory computation.
- **Acoustic Fingerprint**: `D:\My_Homepage\My_Resources\AI_Biometric_Profile\Voice_Profile\voice_acoustic_fingerprint.json`
- **Voice Usage Policy**:
  - Whenever generating audio or video lectures voiced by Dr. Rajdeepak, ALWAYS use the authentic reference audio from the profile above.
  - Never generate generic robotic voices or uncalibrated synthetic tones.
  - Condition speech synthesis models (e.g., F5-TTS / zero-shot flow matching) directly on these reference samples and adhere to the acoustic profile (baseline median pitch 127.8 Hz, mean 135.0 Hz, emphasis ratio 2.43x).

