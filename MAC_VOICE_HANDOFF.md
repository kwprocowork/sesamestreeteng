# Mac voice handoff: playmat proportions and replayable Cat’s Hideaway

Base: published Site Build 84, source 5c32c9abaf5caf961421cf706dfcaac35ef9568e. The user subsequently approved temporary default English narration and publication through Sites. The earlier recording-only hold is lifted.

Implemented:
- Keep the large Schoolbus playmat and fence, restore native props to normal world size, transform actor/camera/effect frames consistently and shrink matching collision bodies. Preserve seven routines and purchased items.
- Remove decorative activity neighbours; retain only hosts with station instruction roles. Cat uses its guide and search cat.
- Shorten the scene opening to a 4.8-second close orientation with one spoken invitation. Maintain contextual yellow-spot instructions.
- Keep floor framing inside episode bounds while preserving the player, with closer exploration and parent answer reminders above the scene.
- Cat: start at guide/yellow spot, 2.6-second authored dash, elicited Where is the cat?, Next to four free-choice yellow hideouts, one random hideout per replay (no immediate repeat), accurate negative/found statements, native search animations, short reactions, hearts and happy pose, then final parent-approved Yes, I can find the cat. It is [place]. No automatic pronunciation answer.

Checks passed in Interface:
- verify-cat-replay.mjs: 16 search orders, every hideout and first–fourth success; routes, pause, hidden result, no repeat completion.
- verify-activity-bounds.mjs: 45 portrait/landscape and edge/centre views, visible player and in-bounds floor corners.
- verify-open-campus.mjs: other ten chapters, actual model meshes and route progression.
- verify-playmat-reference.mjs and verify-schoolbus-world.mjs: seven routines, original positions, normal world scale, matching action transforms and replay cleanup.
- verify-owned-placement.mjs: 47 saved purchasable items and placement migration.
- verify-task-focus.mjs, verify-task-touch.mjs, verify-playmat-camera.mjs and verify-front.mjs.

Mac follow-up:
1. Pull/reconcile the shared source; preserve newer changes.
2. On Mac headquarters run ../.voice-venv/bin/python tools/bake_voices.py. New dynamic cat models are included in tools/voice-lines.mjs via dist/schoolbus/cat-search-lines.js. The authorized device English fallback is temporary; existing/new Mac recordings take priority.
3. Pass node verify-voice-coverage.mjs. Interface currently reports 16 missing af_heart segments (question/prompt, location models and final answer parts).
4. Perform real rendered portrait/landscape play checks: every hiding place, oral Next, final approval, cat reveal and hearts, camera/prop visibility and the seven home routines. Interface preview relay was unavailable; numeric framing checks are not a visual review.
5. Package the tested pushed commit, save/deploy the existing private Site, then use Mac install_synced_game.py / github_mirror.py --check and confirm public Pages deployment per AGENTS.md. Do not report the public game updated before confirmation.

The upgrade is being published through the existing Site. The separate public GitHub Pages mirror has not been verified from Interface. Audio recordings, private reference files, Mac voice models and private runtime data were not changed or published.

## Transportation Museum follow-up
The museum now uses randomized covered train/bus/bicycle/boat/airplane exhibits, sound clues, a parent-confirmed guess and a describing turn. `MUSEUM_LINES` in `dist/schoolbus/transport-museum.js` is included in the public recording catalog. After the new transport vocabulary entries, coverage currently reports 39 public segments using the authorized temporary English fallback; bake the complete catalog to replace them. The compact town and shared manual-camera changes are included in the same source update.


Release 90 adds MAGIC_LINES, five comparison question/answer pairs, four left/right card-pair instructions, and Bert/Ernie anatomy demonstrations to tools/voice-lines.mjs. Re-run the catalog and bake missing af_heart clips before replacing the temporary default voice. Publish the matching source on the Mac mirror after verification.
