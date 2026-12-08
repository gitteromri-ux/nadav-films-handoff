# Nadav films: handoff of work to date (8 Dec 2026)

No film was assembled. This package holds the prep work.

## Source footage (Google Drive folder 1b8UJzz5niEg1M4Sc-EB6yeMcojHfAVlb)
Sony A7R III, S-Log3 / S-Gamut3.Cine, 1920x1080 50p. Camera audio clips at 0 dBFS (needs declip).
- C0001-C0011: woman presenter (Ariel Pollack-Starr)
- C0012-C0015: Nadav script 1 (front)
- C0017-C0020: Nadav script 2 (front)
- C0021-C0023: Nadav script 3 (front)
- C0024-C0028: Nadav side-angle pickups

## Film 2 (script 2, dementia) take selection, times in seconds (speech-recognition word times, refine by ear)
- Hook "Could nearly half of dementia cases be prevented or delayed?": C0018 5.66-13.15 (side-angle version: C0028 4.64-9.48)
- Lancet line: C0018 14.96-28.52
- "It's a finding about populations... mother or father": C0018 30.60-39.62
- Intro "I'm Nadav Davidovitch... European Region": C0018 41.94-53.40
- "Take hearing loss.": C0018 56.78-58.04
- Dinner story through "better chance of hearing the punch line": C0018 85.94-134.04 (retake; first attempt at 59-70 abandoned)
- "That's a change worth making on its own.": C0019 9.44-12.12 (also C0018 136.16-138.70)
- Certificate section: C0019 13.22-64.98
- Sign-off: C0020 10.32-15.28 (last take; also C0020 0.00-3.94, C0019 66.32-71.22)

## Film 1 (script 1, twelve years) take selection
- Hook "A longer life isn't always a healthier life.": C0014 5.62-8.82 (side-angle: C0026 4.22-7.12)
- "Researchers compared two numbers... full health.": C0014 9.92-19.36
- "In the United States... 180 countries studied.": C0015 ~12.2-19.67 (he says "over 180 countries")
- "That's a national average...": C0015 20.77-27.69
- Intro: C0015 29.81-39.37 (side-angle: C0024 7.03-16.21)
- Baseball story through "The other is about dignity.": C0015 40.69-90.01
- "Let him tell you... How was the game?": C0015 172.26-184.73 (last retake)
- Certificate section: C0015 186.01-244.72 (side-angle of "Across six courses...": C0027 16.46-24.50)
- Sign-off: C0015 245.96-250.12

## Folders in the zips
- footage/: word-level transcripts (<clip>.en.json), stills, show.py to print them
- scripts/, production_deck_text.md, julie_playbook.md, research_rights_tools.md
- cards/: card copy (film1.json, film2.json), renderer, stills for both films, thumbnail layers; motion .mov for Film 2 (not reviewed)
- grade/, edit/: S-Log3 to Rec.709 look (mklut.py, look.py), test LUTs, test frames. Light drifts during the shoot, so exposure/white balance need per-shot matching.
- audio/: voice cleanup chain (voice_chain.txt, voice.sh), before/after samples. Not checked by ear.
- music/: licensed Artlist WAVs (my picks, not approved by you): new_life_noam_zaguri.wav (Film 2), a_new_film_yehezkel_raz.wav (Film 1), the_dream_of_life_semo_yoed_nir.wav (alternate)
- broll/artlist/: 21 licensed Artlist HD clips; broll/src/: 10 clips from your Drive; broll/picks.md
- broll/europe/: European Commission Audiovisual clips, CC BY 4.0. Required credit: "(c) European Union, 2026, licensed under CC BY 4.0". No EC logo, no implied endorsement. The hemicycle is the European Parliament chamber.
- assets/: ASPHER and LLA logos, fonts, outro videos, sources list (SOURCES.md)

## Open points
- ASPHER logo use should be cleared with ASPHER.
- "President-elect" is said on camera; the deck text says "candidate for president-elect".

## Downloads (all four packages)
- [1. Notes, take list, transcripts, cards, grade, audio (37 MB)](https://github.com/gitteromri-ux/nadav-films-handoff/releases/download/v1/nadav_1_notes_transcripts_cards_grade_audio.zip)
- [2. Licensed music WAVs (130 MB)](https://github.com/gitteromri-ux/nadav-films-handoff/releases/download/v1/nadav_2_music_licensed_wav.zip)
- [3. B-roll, Artlist and Drive (1.4 GB)](https://github.com/gitteromri-ux/nadav-films-handoff/releases/download/v1/nadav_3_broll_artlist_drive.zip)
- [4. Europe footage and brand assets (586 MB)](https://github.com/gitteromri-ux/nadav-films-handoff/releases/download/v1/nadav_4_europe_footage_and_assets.zip)
