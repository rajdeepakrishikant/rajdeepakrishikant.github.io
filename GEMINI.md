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
- **Authentic Voice Master**: `D:\My_Homepage\My_Resources\My Voice\Extracted_Voice.wav` (73.00s continuous pristine master speech, 24 kHz Mono, broadcast-mastered to **-14.0 LUFS** / **-1.0 dBFS True Peak**).
- **Curated Reference Speech Library**: `D:\My_Homepage\My_Resources\AI_Biometric_Profile\Voice_Profile\reference_speech_samples\`
  - Paired transcripts & contexts: `reference_speech_samples\reference_transcripts.json`
  - Specialized pristine topic clips: connected graphs, semigroup closure, group multiplication, associative property, identity elements, inverse matrices, vertex degrees, path conditions, and elementary row operations.
  - Usage Guide: `D:\My_Homepage\My_Resources\My Voice\VOICE_USAGE_INSTRUCTIONS.md`
- **Acoustic Fingerprint**: `D:\My_Homepage\My_Resources\AI_Biometric_Profile\Voice_Profile\voice_acoustic_fingerprint.json`
- **Voice Usage Policy**:
  - **CRITICAL**: NEVER directly cut or splice raw unscripted speech recordings as audio tracks in lecture videos (prevents hesitations, breathing stumbles, and natural pauses).
  - Whenever generating audio or video lectures voiced by Dr. Rajdeepak, ALWAYS condition speech synthesis models (e.g., F5-TTS / zero-shot flow matching) on the pristine reference samples above.
  - Never generate generic robotic voices or uncalibrated synthetic tones.
  - Adhere to the biometric acoustic profile (baseline median pitch 136.2 Hz, mean 140.5 Hz, vocal tract length 17.5 cm, emphasis ratio 2.24x).
  - All generated lecture audio MUST be mastered to **-14.0 LUFS** with a **-1.0 dBFS True Peak ceiling** (YouTube/streaming standard) so students can hear clearly on laptop/phone speakers without headphones.

## Teaching & Course Development Protocol
- **General Course Plan & e-Content Framework**: `D:\My_Homepage\My_Resources\Teaching\00_General_Framework\General_Course_Plan_Framework.md`
  - MUST always be retrieved and adhered to when planning, scripting, or generating any lecture material (4-Quadrant e-Content, Manim vector animations, light golden/navy palette, no face-cam, personal academic header).
- **Strict No-Affiliation in Videos**: NEVER mention institutional or university affiliation in any lecture video (voiceover audio, narration script, title slides, lower-thirds, or video credits). The visual header for all video visuals and slides is strictly: `Dr. Rishikant Rajdeepak | [Course Title] | rajdeepakrishikant.github.io`. Institutional affiliation is reserved strictly for LaTeX course notes, exam papers, syllabus design documents, and editable YouTube descriptions.
- **Particular Course Plans Repository**: `D:\My_Homepage\My_Resources\Teaching\01_Course_Plans\`
  - For whichever course is being developed (e.g., `Linear_Algebra\Course_Plan_Linear_Algebra.md`, `Calculus\Course_Plan_Calculus.md`), ALWAYS retrieve and follow that course's particular course plan before generating any module or lecture content.
- **Content-First Principle**: Focus strictly on generating high-quality lecture content (scripts, animations, authentic voice synthesis, LaTeX notes, exercises). Do NOT create or modify webpage files until explicitly instructed by the user.

## Mandatory Course Taxonomy & Nomenclature Standard
All agents, in all current and future chat sessions, MUST strictly adhere to this exact hierarchy and nomenclature for any course, syllabus, script, lecture, or asset generation:
1. **Course**: Course Code (e.g. `LA`) + Course Name.
2. **Course Learning Outcomes (CLOs)**: Overarching competencies (`CLO 1` to `CLO 4`).
3. **Unit**: Broad thematic pillars (`Unit 1`, `Unit 2`, etc., tag `U1`, `U2`...).
4. **Module**: Self-contained pedagogical chapters under a Unit, numbered strictly by tens (`M10`, `M20`, `M30`... tag `M10`, `M20`...) to allow inserting intermediate modules (e.g. `M15`).
5. **Topic**: The core conceptual subject inside that module.
6. **Subtopics**: The fine-grained procedural steps/scenes (basis for 1–3 min micro-clips).
7. **Assets**: Deliverables (`Notes`, `Video`, `Sim`, `Tool`, `Code`, `Problems`, `Solutions`).

- **STRICT UNIVERSAL ENFORCEMENT**: Regardless of the terminology used in raw input resources provided by the user (e.g., whether an external syllabus or uploaded PDF calls items "Chapters", "Lectures", "Sections", or "Parts"), the agent MUST automatically map and restructure them into this standardized `Course -> CLOs -> Unit -> Module -> Topic -> Subtopics -> Assets` hierarchy, unless the user explicitly commands an exception.
- **Audio Loudness Standard**: All generated lecture audio MUST be mastered to **-14.0 LUFS** with a **-1.0 dBFS True Peak ceiling** (YouTube/streaming standard) so students can hear clearly on laptop/phone speakers without headphones.



