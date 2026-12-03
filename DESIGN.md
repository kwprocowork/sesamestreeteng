# Letter Garden Delivery

Rosita has four surprises to deliver to two garden houses: A/a and B/b. The child chooses her own unlocked character, then helps each item find its letter family.

| Round | Hear and recognise | Find in the 3D garden | Speaking target |
| --- | --- | --- | --- |
| 1 | Capital A among A, a, B, b | Apple | Capital A. Apple. |
| 2 | Small a among A, a, B, b | Ant | Small a. Ant. |
| 3 | Capital B among A, a, B, b | Ball | Capital B. Ball. |
| 4 | Small b among A, a, B, b | Butterfly | Small b. Butterfly. |

Letter choices change position on each round. Each successful recognition opens a short walk to the corresponding 3D object. The child tries the speaking task before hearing a model. A parent confirms her response or chooses a shorter practice phrase. Speaking never times out. A successful delivery makes the object disappear from its pedestal.

After all four deliveries, the game revises the words in order: apple, ant, ball, butterfly. A picture is shown and a voice pronounces the word. The child chooses among four written words. The distractors are not any of the other learning targets:

| Picture / spoken word | Same-initial distractor | Two unrelated distractors |
| --- | --- | --- |
| apple | airplane | cat, sun |
| ant | alligator | fish, moon |
| ball | banana | dog, hat |
| butterfly | boat | car, tree |

Choices are shuffled on each question. A wrong answer stays on the same picture and offers another listen. A correct answer receives a short confirmation before moving on. This chapter is classified as a vocabulary game; the earlier capital/lowercase tasks remain its lead-in.

After the parent confirms notes and XP, the child sees one memory card at a time. “I know this word — save it!” explicitly adds that word to the vocabulary bank as learnt/remembered, attributed to the child's own action. A practice button repeats the word; a Save later action leaves the remainder queued. Saved words are unique, repeat saves update the existing entry, and the save queue survives reloads. The bank offers pictures, pronunciation, and checkboxes for named reusable word sets. The bank and word sets are browser-local; a new game generator from those sets is not included yet.

Rosita stays at a marked yellow side station during gameplay. Two tiny robot helpers remain at the edges and cheer on successful actions. NPCs fade if the dragged camera puts them across the sightline to the player or task target. A fuller, louder original soundtrack plays on the welcome page and trailer. Gameplay music is softer and ducks further during narration and child speaking turns. The planned adventure remains short, with unlimited speaking time; saving words is a separate closing activity.

Progression adds surprise without failure: on each level-up, choose one of three mystery boxes, every one containing a still-locked friend. Only one opens and is claimed; the other candidates remain available for later levels. Unopened rewards and the generated choices are persistent, so leaving the page cannot lose a reward or reroll its choices.

## 3D park trailer and varied vocabulary rounds
The front page is a 40-second cinematic montage: 20 two-second solo scenes, using exactly four random friends selected from the full 19-character roster per page arrival/restart. Every character has five distinct authored actions in `CHARACTER_ANIMATIONS`; every selected friend gets five appearances. Clips combine character rigs with props (cookies, guitar, flowers, kite, cooking pan, juggling balls, bubbles and magic sparkles). Tango and Snuffy have body-motion adaptations; Oscar stays grounded in his can. Five exclusive park decoration groups, changing sky palettes, camera angles, subtle dolly movement and short shaded dissolves distinguish the cuts. Captions and cast names remain below the canvas. Pause, reduced motion, visibility and parent-panel behaviour are preserved. The story is general playful fun, independent of the lessons. Navigation works with a labelled still-photo fallback without WebGL. Trailer casting does not unlock gameplay friends.

Vocabulary world placements, guided practice order, final review order and four-choice answer positions are randomized independently. All four letter forms and words are still covered exactly once; matching letter/word targets and parent speaking gates stay intact. The guide remains at the side.

## Stickers and one-item outfits
Completing any adventure earns three golden stickers bearing Elmo's smiling face. The celebration shows all three arriving and the updated wallet. Replays keep the full sticker reward; XP still follows its existing rules. The sticker shop contains eight visible, fixed-price items at 1–3 stickers. Each bought item is owned permanently in the wardrobe; a child chooses whether to equip it. A single equipped-item ID guarantees only one item is worn/carried at a time. Equipment is visible on the 3D playable character and survives switching friends. No default character choice is introduced. Clear prices, affordability states and ownership labels avoid duplicate or unaffordable transactions. The shop returns to the same celebration so learning-word saves and earned character reveals can continue.

## Chapter 03 — What do you want?
Source learning targets from the supplied book: cookies, bread, rice, ice cream, juice and milk, and the six food questions “Do you want …?” The new story features Rosita and a baby brother in a cozy pretend kitchen/nursery. The guide stays at the existing side station. The grown-up puppet helps with milk at the ending; the player handles pretend props on low stands.

The opening invites “What do you want?” Then each of the six food rounds combines a spoken/picture match, a short walk to a randomized prop position, and a parent-confirmed question. The baby politely declines the first five and accepts milk. The child next makes a free choice and says “I want [choice].” A final “The baby wants milk” turn supports show-and-tell. There are nine speaking turns, each with optional full/short pronunciation models, unlimited response time and direct parent acceptance in the speaking dock. Roughly five minutes is a pacing target, never a cutoff. Three stickers and the usual XP are granted once at parent-confirmed completion. Six words can be explicitly saved one by one; memory-card batches now support varying lesson sizes and preserve earlier unsaved words.

## Baby, Mama and house label refinement
Replace the initial simplified family meshes with dedicated, proportioned models. Facial detail is positioned on each ellipsoidal head. Mouths are closed three-dimensional curves with positive surface clearance; expression changes switch stable frown/smile geometry, never distort an oval mouth. Mama has a warm closed smile, soft bob hairstyle, collar, dress, shaped arms/hands and shoes. Baby wears a cotton-coloured romper and white bib, with seated limbs and soft brown curls. The high-chair back sits below the head.

All nine house labels have high-resolution text fitted to the available texture width, matched texture/board aspect ratios, generous padding and 11.3:1 ink/background contrast. Raised food labels remain above their props, and separate Baby/Mama name cards identify the family. Labels face the camera with bounded distance-aware scaling; depth testing remains enabled so they do not appear through furniture or walls.

## Manual pronunciation and nearby parent approval
Automatic microphone detection is removed. Every speaking turn presents Try first, Hear pronunciation, Shorter phrase, and Parent: accept answer in a fixed dock below the 3D scene. The complete model is optional and never auto-advances or reduces XP. Parent approval is direct, without opening a menu or waiting for detected sound. Parent approval stays available during narration/model playback; accepting stops that playback. Rapid duplicate parent taps cannot skip the following turn. American-English model playback honours an explicit request even when automatic story voice is muted.

The welcome/trailer soundtrack cycles four melodies with bass, chords and light percussion, using a louder front mix and a quieter gameplay mix. Music ducks during all speech and child speaking turns, has an independent mute button, and starts from a visible Play music or navigation gesture. No autoplay or microphone permission is requested.


## Standing design direction — immersive story missions
Every future learning story must fit the master game: keep tasks in the shared 3D world and use movement, characters, objects and missions. Do not open a separate learning window, worksheet panel, or full-screen task card to carry out a mission. Parents may use setup/review panels; gameplay prompts, pronunciation and parent approval remain in the existing dock below the scene. Include meaningful walking between objectives and direct interaction with the actual characters/objects. Retain engaging story motivation, animation and mission progress rather than a succession of vocabulary exercises.

Chapter 04 replaces its human-figure window with a park detective mission. Rosita asks for a part; the player walks to Bert or Ernie, uses the existing proximity action, and taps the part on the actual 3D puppet. Small features use a closer camera in that same scene. Left/right means the friend’s anatomical side, with optional parent setup to omit directional language. A second relay revisits selected words on the opposite side when paired. The player must walk to the dance stage before celebrating. Standard speaking practice waits for nearby parent approval, and the full pronunciation model remains optional. Word selection, notes, stickers and vocabulary saving persist.

## Phonics proposal and character casting
See PHONICS_DESIGN.md for the implemented Sound Safari Parade chapter based on the family's A–H worksheets. It is the fifth playable chapter. Use two distinct random parent-enabled letters and four source words, with all missions in the master 3D world.

Story guides rotate among suitable friends and must differ from the player. In particular, choosing Rosita must never leave a Rosita story NPC. Apply guide names consistently to the 3D actor, portrait, dialogue, narration and parent previews. Bert has a substantial upright black tuft; Ernie has a fuller tousled black hairstyle. Their shared 3D puppet builder carries this design into gameplay, mission NPCs, and the trailer. Keep the body-part hair target aligned with the larger geometry.

## Phonics open-park revision
The current Chapter 05 is the two-round open-space search documented in PHONICS_DESIGN.md. Round 1 accepts either not-yet-found word for the requested sound and covers all four school words. Round 2 uses two or three words on large NPC-held spelling cards with a coloured initial. Four slowly roaming park companions include one Sesame Street guide distinct from the player. NPCs wait eight seconds before searching and never claim an answer. Animals wander, fish stay in the pond, and static objects sit on furniture or ground. Keep fish/fin on the same model and preserve the card if the player switches character mid-game.

## Version 19 — living environments
All five chapters and the trailer use a shared LivingEnvironment layer. Preserve the existing game actors, task coordinates, raycast targets, movement and parent controls. This is environment art, never a new task window.

Locally generated wood grain, woven cloth, masonry, bark, grass and water textures add surface detail and bump response without external asset requests. Outdoor scenes have a gradient sky, an extended terrain skirt, a distant residential streetscape, branching trees with instanced leaves, a bandstand, slatted benches, flower borders and a decorative pond. Existing large green sphere tree crowns are replaced with leaf clusters. Clouds drift, birds circle, leaves sway and pond rings expand. Indoor chapters receive pleated fabric curtains, wall joinery, cornices, ceiling pendants and woven storage seats. Lighting has lower ambient fill for clearer modelling and shadows.

Scenery is cached per chapter, with only the active set visible. Decorative movement pauses with parent panels and honours reduced motion; objects remain in the world and out of mission routes. Learning meshes, cards, actors and shared actor materials are excluded from material changes. No changes to progression or saved data. Browser preview infrastructure was unavailable for this release, so actual tablet appearance and frame rate require device review; scene assembly, material isolation, motion, all phonics walking routes, trailer casting and existing learning controls have automated coverage.

## Chapter 07 — Comparison: Abby’s Toy Parade
Abby hosts in her home toy theatre, or Grover hosts if Abby is the player. Each two-visit cycle covers the four acts in randomized order, with both slots eligible for any act on the first visit. Each session features two pairs. Children open the toy chest, start the act, identify both toys in the world, and say one adjective sentence per toy. A favorite toy is carried to the stage for a fifth speaking turn and a victory lap. Optional models, parent confirmation, a free-text note and ordinary chapter rewards use the shared controls.

## Family picture stories
A Mac LaunchAgent turns settled photo batches into validated story data with a local vision model. Each chapter uses the shared 3D game, a character choice, a parent preview, physical stops, optional pronunciation and parent approval. The Mac builds a local play page. Paired browsers can read an optional encrypted chapter catalog; an unpaired browser can import an individual generated JSON. Picture data and GitHub write credentials are kept off the hosted site.

## Version 37 — Little Rabbit, the whole book

The chosen Sesame Street character helps a separate Little Rabbit actor. Direct inspection of all 15 source photographs establishes 14 story spreads after the cover. `rabbit-delivery.js` maps every spread to 22 ordered events, 38 physical actions, and 16 short parent-approved speaking turns. The intended session is 5–10 minutes with unlimited speaking time.

Events: water and pull the family's carrot; admire it; accept Mum's errand; tie the bow; carry it out; march left/right; rest on the hot hill and answer Cat; drink by the stream and answer Fish; rest and let Rabbit nibble grass in the forest, then answer Bird; arrive at Grandma's tree house; knock and see Grandma at the window; welcome/hug; deliver the intact carrot; make music/dance together; wave goodbye; return past the animal friends; greet the waiting parents; report that Grandma is happy. The hungry Rabbit never eats Grandma's carrot. No child is instructed to eat wild grass or mushrooms.

Nine scenery groups change with the story, keeping master-world movement and camera controls. Water droplets/growth, rising carrot, bow, carried gift, fish motion, bird motion, opening door, Grandma's appearance, actual gift transfer and interactive musical notes provide visible consequences. Missions require proximity to their physical destination and repeated actions have a cooldown. Parent panels pause animations; speech waits for manual acceptance. Character selection, wardrobe, XP, replay accounting, notes and three-sticker completion remain shared.

This authored chapter replaces the earlier generic five-marker chapter at its existing ID. It is included in the game itself so ordinary game links show it; paired feed refreshes cannot overwrite the authored reconstruction. Other generated chapters still use the existing generic renderer. Source photographs are not published. `verify-rabbit.mjs` exercises the complete sequence, page coverage, gift continuity, proximity/duplicate guards, pause, replay reset and reachable destinations.

## Little Street town

The trailer leads to character selection inside the player's house. The same
chosen character explores the house and streets, travels to each destination,
and plays the existing 3D story. The house has three landmarks: the front
door, the Activity Corner, and the bedroom. The street connects two rows of
destinations with a main path, a fountain, benches and flower beds.

| Destination | Adventure | Landmark |
| --- | --- | --- |
| Discovery Playroom | Can you find the ball? | Red ball over the door |
| Letter Garden | Letter Garden Delivery | A and B planter blocks |
| Sound Safari Park | Sound Safari Parade | Rainbow chimes |
| Boogie Bandstand | Body Boogie | Drums at the entrance |
| Cat’s Hideaway | Can you see the cat? | Paw-print door decorations |
| Little Playhouse | What do you want? | Striped awning |
| Toy Theatre | Abby’s Toy Parade | Marquee and curtains |
| Rabbit’s Farm | Little Rabbit’s Special Delivery | Carrot planters |
| Story Cottages | Imported family picture stories | Individual doors in the north extension |

Walk with the keyboard, touch pad or joystick. The map shows the player’s
position and lets the player place a gold marker at a destination. Use the
hand or Space near a door to enter. The Activity Corner also lists every
story and takes the player there along the town paths. Both entry routes use
a three-second travel scene before the destination’s existing parent preview.
Closing a preview returns the player to the door. Completing a story brings
the player back outside after notes, rewards and optional word saves.

Each day has 10 minutes of active play, including walking and travel. Parent
panels, background tabs, and the story’s wrap-up pause the clock. On expiry,
a story in progress can finish with its existing parent controls. Outside a
story, expiry immediately starts the bedtime sequence. The character goes
back to the house, walks to the bed, and lies down. The allowance persists
in the browser and renews at 06:00 Hong Kong time. Learning records, stickers,
and outfits are independent of the daily allowance.

## Sesame Street Town expansion

The house opens onto an original theme-park town inspired by the family's
reference photos. The rainbow gateway opens onto Welcome Plaza and its
fountain. A central promenade and two outer walks connect Main Street,
Wonder Park, and Adventure Gardens. Imported family stories extend the north
end at Storybook Lane. The streetscape uses curved pavilions, striped
awnings, painted marquees, park lamps, and the glass-roofed Rainbow Arcade.

| District | Adventure entrances | Walk-up attractions |
| --- | --- | --- |
| Welcome Plaza | My House and the Activity Corner | Rainbow Carousel, Cookie Café, Bubble Bay |
| Main Street | Discovery Playroom, Cat’s Hideaway, Little Playhouse | Storybook Library |
| Wonder Park | Letter Garden, Abby’s Toy Theatre | Starlight Dome, Skywheel |
| Adventure Gardens | Sound Safari Park, Boogie Bandstand, Rabbit’s Farm | Rainbow Station |
| Storybook Lane | One signed cottage per imported story | |

Approach an attraction and use the hand or Space to activate its in-world
effect. The map and nearby HUD use the same full names as the high-contrast
entrance signs. Family cottage signs wrap from the full story title. The
map lists attractions and stories by district, and the house’s Activity
Corner continues to launch stories with the three-second trip.

## The player’s house

The player selects a character immediately after pressing START, then enters
the house. The low, unlabelled main entrance is centred in the foreground exterior wall.
The house and town map can guide the player to the door. The Activity Corner
still starts the three-second journey, showing the route through the house.
The white play fence has clear gates. The wardrobe stands along the left
wall with its doors facing right, leaving a straight aisle to the bed.
The house legend and shortcuts sit in a strip above the 3D view.

The plain padded play mat has a toy kitchen, a vehicle and a small piano.
The house has cartoon clouds, scalloped trim, a wall rainbow and two framed posters picked
from the ten supplied images on every entry. Consecutive visits do not show
the same pair. The glass-front cabinet draws eight collectibles from the existing
Sesame Street character roster. Figurines, standees and portrait medallions
use different scales and display bases.
The bedroom's bed and bedside lamp are part of the bedtime sequence.

| Station | Interaction |
| --- | --- |
| Parent Notes | Read the existing parent journal from the desktop computer. |
| Wardrobe | Equip or remove an owned accessory. |
| Word Library | View saved words and hear their pronunciation. The shelf shows 24 named books at a time, with pages available in the library. |
| Figure Cabinet | Choose an unlocked character using the existing picker. |
| Activity Corner | Choose a story and travel from home. |
| Main Door | Leave the house for Welcome Plaza. |

## Home storage and the Sticker Shop

The house has four full-height walls and a high ceiling. The camera
stays inside that shell, including when the player drags, zooms, or
changes the house view. The camera starts at half optical magnification
so more of the interior fits. The plain play mat has no sign and sits
against the rear wall. The front door transitions directly to town.

The toy cupboard displays bought toys on its shelves. The separate
walk-in Store Room holds furniture and decorations and provides access to
bedding. Furnishing spots line the perimeter walls and turn each piece
toward the open floor. Existing saved pieces carry over to those spots
and automatically face inward. Returning a piece to storage frees the
spot. The central floor stays open, with clear routes to the interactive
stations and the bedside.
Bedsheets and one plush can be displayed together.

The Sticker Shop has departments for accessories, clothes, furniture,
toys, decorations, and bedding and teddies. Existing stickers and
purchases carry over. Purchases and house arrangements use the same
browser-local save. Clothes and accessories use the existing single-item
wardrobe, toys go straight to the cupboard, and other home goods go to
storage until placed.


## Town access and attraction scenery

The Main Door shortcut leaves the house directly. On foot, the house
entrance accepts the hand action from a wider approach area. The house
path is wider and marked by two lights. The town camera frames more of
the street.

Only the player's house and story destinations accept entry actions.
Other landmarks appear as scenery on the map. Bubble Bay has a complete
perimeter, a filled ball basin, and a continuous slide connected to a
supported platform and steps. Flower planters add colour at the street
edges.


## Shared depth and surface rendering

The house, town and story scenes share a directional key light,
hemisphere fill, cool rim light and a soft ground contact shadow under
the player. The house key stays below the ceiling. The outdoor shadow
camera follows the player to preserve nearby depth while walking
through town. Night uses a reduced exposure.

Painted scenery gains a subtle procedural bump finish. Low furniture
surfaces use a fine grain, and the bed quilt has woven surface detail.
Town domes and rounded props use smoother geometry. Building entrances
have layered base trim and pilasters, with individual paving blocks
on their approach paths. The material cache excludes actor rigs,
existing textured surfaces, signs and learning targets.


## Build 50: street reference and house gallery
The town now uses continuous blue-grey roads with cream raised sidewalks, marked zebra crossings, corner traffic signals and dashed lane markings. Colourful pitched roofs, flower boxes, mixed pink/green/conifer trees, a distant neighbourhood skyline and rounded hills reinforce the playful 3D street direction of the supplied references. The following camera is lower (6.8 world units) and looks farther ahead; the town fog recedes to preserve the streetscape. Main Street remains open overhead. The home access lane sits at z38 so its pavement clears the home footprint. Street and backdrop meshes are instanced in their own groups.
The house displays six distinct random posters from the existing ten uploaded images: four on the back wall and two high on inward-facing side walls. Portrait and landscape artwork remains contained without cropping. Furniture functions and house navigation are retained.
Validation: house geometry/navigation and all poster draws; town geometry/navigation, destination entry rules, travel timing and daily budget; front flow. Rendered browser verification could not run because the preview relay was unavailable.


## Interactive original-adventure expansion (Build 58)

The original lesson coverage remains, with new practical scenes in the same world. Letter Garden now requires physically carrying each named surprise to its matching A/a or B/b house. Sound Safari and Letter Garden default to full sentences, while optional shorter practice remains available. Cat uses full negative answers. Rabbit keeps all 22 book events, with fuller oral sentences and extra drinking, pulling and waving motion. Body Boogie adds a playable-character dance.

After their existing story, seven adventures have a new three-stop play scene with Pip, an original leaf-eared seed helper: collect a tool, ask permission, walk to a work station, perform three animated actions, describe the result, walk to Pip and tell 2–3 sentences. Safari waters a welcome flower bed; Letter Garden plants a welcome garden; Boogie plays a drum; Theatre opens curtains and animates a toy; Cat rolls yarn for a playful kitten; Rabbit grows another gift after the complete book; Discovery bounces a celebration ball. These are invented extension scenes, not additional factual events from source photographs. Native geometry is reused, without external images or generated video. Parent panels pause action effects; reduced motion uses still changes; each oral turn has manual parent acceptance and no timeout.

Little Playhouse replaces the six prescribed picture-choice rounds. Three foods are randomly assigned to real fridge shelves and three to a table on every visit. The child walks to either area, uses the hand to open/close the hinged fridge, and taps an actual food. Three different non-milk trials come before milk. Each food is named in a full sentence, carried to Baby, and offered with “Do you want …?”. Baby gently shakes his head or smiles for milk. The grown-up helps with pretend milk. A personal food preference and supported 2–3 sentence free-talk ending follow. No food-selection quiz panel is used.

Discovery has an extended 24-by-24 floor and expanded movement bounds, with six hiding places: box, table, chair, basket, tent and stool. Basket lid and tent curtain animate open; the basket is hollow so its ball is visible. Each game searches three shuffled empty locations before the chosen final location, keeping sessions short. Search sparkles and a bouncing found ball add consequences.

Validation: `verify-interactive-rebuild.mjs` tests all extension routes, real Three.js rigs, proximity, action cooldowns, pause, replay, every parent gate and 12 randomized child-choice kitchen runs. Updated chapter, speaking, scene and walking checks retain the existing controls, words, clothing, progress, notes and rewards. Mac-local Ollama supplied a compact initial planning draft; its suggestions were reviewed against existing source coverage. No private pictures or runtime data are part of this release.


## Build 59 — short openings, playable shop toys, shorter Rabbit route

Every adventure now starts with a short animated introduction in the shared 3D scene. The new common opening has two narrated/captioned beats over roughly eight seconds and a Skip intro button. It previews the practical task with native props and the selected player; Cat, Baby, Safari and Rabbit reuse their actual chapter models. The camera cuts to the opening immediately. Parent panels and background tabs pause it, reduced motion retains still changes, and replay/skip callbacks cannot restart a different session. The existing authored “What’s your name?” introduction remains. Generic imported chapters receive a brief based on their own title/intro.

Purchased toys can be taken from the actual Toy Cupboard, carried to the fenced playmat, and placed using the hand near its centre. Up to six owned toys remain on the mat across reloads. Taking a toy removes its shelf display; Return to shelf puts it back. Walking near a mat toy offers the hand action, and directly tapping the toy plays its three-second animation: train/bus driving, rocket launch, bouncing blocks, duck waddling/hopping, or tapping drumsticks. Pause/reduced-motion preferences apply. Ownership is checked; this adds no purchases, XP/sticker costs or unlock changes. The cupboard explains the complete carry/place/tap flow.

At the user’s request, Rabbit’s Farm now draws exactly one of Cat, Fish or Bird per visit. An 18-stop route keeps growing/wrapping/carrying the gift, the selected animal’s rest/drink/snack scene, Grandma’s welcome and delivery, music and the return to the parents. The two other encounter scene pairs are skipped; only the chosen animal appears in the return scene. All 22 original authored events remain available in source, but the shorter route supersedes the previous all-encounters default. The carrot stays intact for Grandma; the in-game preview explains the shortened route.

Mac-local Ollama prepared compact animation ideas, while existing engine-native models were reused. `verify-intros-toys.mjs` covers all opening variants, skip/pause/replay, ownership/persistence/carry/place/return, all six toy ray hits and animations, reachable mat locations and all three Rabbit routes with gift continuity. Existing chapter, house, town and learning-control checks remain in place. Browser QA confirmed an opening and its handoff, and touch-to-play using the same six toy models in a disposable local fixture; no test fixture ships in the release.


## Build 60 — complete, compact word labels

Shared 3D word boards now use measured full-string font fitting and matching canvas/board proportions. The common board is slimmer, with no truncation or ellipsis. Existing individually fitted town signs and phonics cards retain their own layouts.

Little Playhouse uses compact food-specific name tags at the table edge and centred on each fridge shelf. The middle table tag sits lower to separate all three food names. Food labels take priority over decorative/family labels; overlapping secondary tags are suppressed. Compact tags scale using camera-space depth, have bounded screen width, and shrink or hide at the screen edge instead of clipping words or filling the view. Collected foods and closed-fridge labels remain hidden. The fridge door opens farther to clear the shelf labels. Labels keep depth testing and never become food hit targets; selected food practice still shows its full word in the existing dock.

Validation: full-string fitting, landscape/tablet/phone bounds, collision decluttering, requested visibility, existing playhouse/scene and gameplay checks. Browser QA checked the actual food world at room and fridge distances, with all fridge words readable and table tags separated. A disposable local preview was removed before packaging.


## Build 61 — The Wonder Isles town redesign

The town is rebuilt as a larger connected storybook theme-park world. With the current chapters its walkable bounds cover 71,272 world-square units, approximately five times the earlier map area. Five named districts organize the house and venues: Friendship Harbour, Discovery Quarter, Enchanted Gardens, Adventure Heights and Storybook Village. Existing destination IDs, chapters and saved progress remain authoritative. New stories extend the village north.

The Mac bakes a deterministic 13,248-triangle island terrain locally with Python (`tools/bake_town_terrain.py`). Reusable native geometry creates the canal, pedestrian bridges, clock tower, harbour lighthouse, landscaped lagoons, woodland mushroom cottages, pavilion, flower courts, farm plots, windmill, distant castle and mountain skyline, floating sky gardens, balloon couriers and a perimeter train. Boats stay between bridges and the train remains beyond walking bounds. A lightweight gradient sky gives atmospheric depth. No external image/model downloads or private picture assets are required. Repeated props, vegetation and route dots use instancing. Parent panels/background tabs pause town animation; reduced motion uses stationary poses.

All seven existing scenic attractions now accept nearby hand interactions: carousel, café bell, bubbles, library book, stars, Skywheel and station train. These use the existing animated native models and do not spend stickers or award new XP. Doors still lead to the existing stories; house furnishings, toy play, wardrobe and daily play allowance are preserved.

The new World Atlas provides a spatial map, complete destination names, district search, the player position, route preview, keyboard/touch pins, a walking-trail action and a short shuttle ride to stories, attractions or home. Nearby map and north indicator support street exploration; the map stays hidden on smaller screens to protect the playfield. Follow and Panorama cameras offer close play and wider neighborhood views. Collision lookup uses a spatial grid, and recent trails are cached so repeated atlas searches do not repeat pathfinding. Walking trails use bounded A* with clearance checks against the same collision map as the player, including buildings, water, trees and park structures. Canal crossings are possible only on bridges.

Validation includes all fixed destination routes, cross-district routes, bridge/water restrictions, dynamic geometry, atlas pin coverage, native attraction activation, instanced route dots, cached construction and house/story regressions. The reference geometry check has roughly 4,300 instanced props and under 0.7 million triangles; these are geometry checks, not measured iPad frame rates. Browser review verified town entry, the atlas, shuttle arrival, a Skywheel interaction and Panorama, plus the final landscape/sky render. Disposable preview files were removed before publication.


## Build 62 — Entrance clearance and camera comfort

House, town-building and Rabbit-story entrances now provide 4.4 units of headroom and 3.4 units of width, with matching frames and higher signs/awnings. The house wall opening matches its door; Rabbit's frame is open behind the animated leaf. This covers all selectable characters with allowance for hair and accessories without changing story destinations, room routes or saved progress.

During active exploration the camera gently returns its manual orbit and zoom to the follow view every five seconds. Pointer/pinch/wheel input restarts that interval. Parent panels, hidden tabs, speaking turns, learning detail views and authored cinematic shots reset the interval and remain steady. Reduced-motion users receive a direct adjustment instead of a sweep. The camera continues following the character between adjustments. Story exploration defaults to a 1.26 distance multiplier (about 10.5% farther than 1.14); detailed task and portrait views retain their previous distance. Town/house framing retains its existing safe camera bounds.

Validation: actual character/door clearance, house shell and routes, town navigation/scenery, story gameplay and camera timing/protection regressions. Private runtime data and player saves are untouched.


## Build 64 — Warm American-English narration

Mac-local Kokoro-82M (af_heart) prepares cached 24 kHz neural speech for public game dialogue. Warm narration, curious questions, gentle concern and bright encouragement use punctuation-aware delivery and modest speed variation, without imitating a Sesame Street actor. Recordings are AAC in M4A containers for iPad playback, fetched on demand through a sentence manifest. No speech API key, microphone, inference server or running Mac is required while playing the published game. Narration is AI-generated; the parent panel states this.

The shared narrator handles every normal `speak` call. Uncached/dynamic sentences and failed downloads fall back to the best available US-English device voice, preferring enhanced/natural voices. Native delivery also varies naturally rather than using the old uniform 0.85 speed. Speaking models remain optional; nearby parent acceptance stops playback immediately. New speech, muted voice and page exit cancel old audio/callbacks. Tab visibility retains the prior narration lifecycle so callback-driven story introductions can finish safely. Music retains its speech ducking. Isolated phonemes continue using checked clips or parent modelling, not text-to-speech letter names.

`tools/bake_voices.py` reads only public source literals and reusable sentence patterns. Cache signatures include voice/model, wording and delivery speed. Models, Python environments and OCR/source material remain Mac-local. Browser audio failures cannot block gameplay; cancellation and exactly-once completion are tested alongside speaking controls and chapter regressions.


Build 65 completes the narration release by retaining the existing tab-visibility lifecycle and revalidating the small voice manifest once per page load, preventing new dialogue libraries from remaining behind a browser cache. Hashed voice recordings remain reusable.


## Build 66 — Clear task views throughout the stories

A shared TaskCamera composes near-task and interaction views around the actual food, prop, person, word card or body detail. It tests side angles against projected bounds of the selected player's animated rig/outfit and other visible supporting characters. Stable angle selection avoids repeated left/right switching. If a character still crosses the important task area, only that obstructing actor is omitted for that render and immediately restored; its position, equipment, physics and saved state remain unchanged. The NPC involved in the task and the spelling-card holder are protected from this omission. Models in inactive scenery are ignored. No avatar or NPC is moved to clear a camera view.

Coverage includes fridge/table choices, carried food and Baby conversations; Stationery drawing, class conversations and the full sticker poster; Safari objects, the held word card and fish fin; Body Boogie parts; Letter Garden collection/delivery; Cat's search/answers; Abby's toy interactions; Rabbit's complete task route; imported-story stops; Discovery's hiding places; and extension tasks/free talk. Authored gallery portraits, transportation demonstrations, opening sequences and finales retain their own shots. Existing transportation/gallery actor clearance remains in place. Discovery and Cat use lower views when looking under furniture. Rabbit's door, gift, animal and family shots use their real scene objects rather than only their walking marker.

Task composition reacts immediately instead of waiting for the five-second free-exploration recenter. That recenter is suspended for active task views. Dragging/pinching keeps a short manual grace period; camera-relative walking holds the current heading and follows translation until movement is released. Parent panels/background pauses freeze composition; reduced motion avoids a moving transition. The wider story default remains for free exploration, and precise part/card shots retain their authored scale. Speaking never has a deadline or a camera-driven acceptance.

The fridge now places food on the actual shelf surfaces, with clearance below the next shelf, and uses a separate column for complete labels. A near-level front/side camera reveals every compartment. Table randomness, free food choice, three trials before milk, parent acceptance and the narrator are unchanged. A pre-existing circular entity-reference error in the Safari opening was resolved by cloning the display model rather than its runtime interaction root, allowing that chapter's camera flow to start reliably.

Validation: 30 task/phase adapters, 75 portrait/landscape obstruction scenarios, 84 actual selectable-character compositions, visible/selectable food rays across 12 randomized layouts, stable/manual/movement/restore behavior, plus chapter/voice/house regressions. Local browser review exercised fridge, NPC face, sticker poster, word card, fin, low chair and Baby views, including portrait tablet framing. Disposable preview controls are removed before publication.


## Build 67 — One voice for narration, demos and NPC replies

Every spoken word and sentence uses the same Mac-prepared Kokoro af_heart American-English recordings. This includes pronunciation demos, shorter practice, vocabulary playback, guide instructions, NPC answers, gallery relatives, food choices, body-part sides and repeated lines. The previous browser/device speech fallback is removed. A delayed manifest is awaited rather than switching speaker. A failed recording leaves captions and parent controls available, offers retry and never substitutes another voice. Checked isolated phoneme recordings, including parent-supplied checked sounds, remain a separate learning resource so sounds are not replaced by letter names.

The public speech catalog now evaluates actual chapter data and gallery round variants, includes short NPC answers and enumerates generated demo/clue patterns. The Mac reuses the existing audio cache. verify-voice-coverage.mjs verifies public speech segments and asset presence; verify-narrator.mjs covers manifest readiness, speaker validation, same-file retry, unavailable audio, cancellation and exactly-once completion. Question-based shorter workshop models retain their punctuation. Future story releases must bake and verify new dialogue before publishing. This supersedes earlier device-voice fallback instructions.


## Latest universal design — short, gentle pattern adventures (November 2026)

This supersedes earlier requirements for 5–10 minutes, a separate oral gate at every event, and mandatory 2–3 sentence free talk. Default to THREE meaningful world actions per visit, with a maximum of four. If the source offers more activities, choose a varied subset for replay; keep necessary story context and the ending through brief animation/dialogue. Target normal play within about three minutes, without a speaking countdown or forced cutoff.

Use ONE simple sentence pattern per game, repeated with small vocabulary substitutions. Keep its model visible and use the same af_heart voice. The child may try or skip each practice and continue immediately; do not require parent approval after each turn. Finish with one easy show-and-tell sentence and an optional second sentence. A nearby parent accepts only this final show-and-tell. Skipping practice must not reduce XP or be recorded as a pronunciation failure.

Make scenes open, spacious and lively: connected outdoor paths, open pavilions, several cute original NPCs, playful short animations and visible consequences. Allow direct object selection and tap-to-walk as well as movement controls. Avoid repetitive multi-tap chores, precise arrival gates, wrong-answer loops, and compulsory trips between the same stations. Keep the selected player visible; compose selected tasks side by side and preserve stable food taps, drag/pinch control and reduced-motion support. Preserve wardrobe, selected words, progress, notes, rewards, private runtime data and all existing chapter identities. Source story references remain factual; label invented supporting play separately.


## Latest headquarters decision — Schoolbus visuals, Version 69 layout (28 November 2026)

Use KW Schoolbus v223 as the source for rounded/bevel geometry, generated materials, lighting, renderer/post-processing, original NPC rig and playmat prop animations. Retain the Sesame Version 69 HOUSE AND TOWN LAYOUT and chapter identities. Only the Schoolbus PLAYMAT area applies to this house; do not copy its other rooms, floor plan, household furniture or district layout. Preserve Sesame characters, wardrobe/unlocks, bought toys, shop, progress, oral content and existing audio. See the checked-in `docs/SCHOOLBUS_ASSET_MAP.json` for inspected builders and the selected port. There are no GLB/GLTF assets in either inspected backup family; the reference uses procedural meshes.

The approved daily flow is three active minutes at home, a bicycle/walking journey with optional help for at most two neighbours, a short Version 69 story, an optional second story, then home/night and rewards. Keep energy/hygiene recovery at the fridge and washing station. No speaking deadline; one simple pattern, optional practice, final parent-accepted show-and-tell. New narration was explicitly authorized in the same cached Kokoro `af_heart` voice. Never claim a numerical visual-match percentage without measurement.


## Exact Schoolbus playmat and clear home activities
Use the source Schoolbus playmat surface, fence/gate, nine native prop coordinates, and all seven home-action animation states. Adapt the Sesame character rig for original sitting, leaning, arms/legs and props; reset correctly on every replay/cancel. Only uniformly place/scale the reference playmat within the V69 home; preserve the surrounding V69 house/town. Personal purchased toys use side slots, outside the reference arrangement. Fridge and tap belong flush against the left wall, facing the open floor; keep their approaches walkable. During home/playmat/personal-toy actions compose the visible selected character and active prop together, fit portrait/landscape, avoid the character blocking the task, and temporarily fade only nonactive foreground furniture when necessary; restore after play. Never hide the player or active task objects.

During a home animation, temporarily hide the floating life panel so it cannot cover the character on portrait screens. Reference car rug uses a polygon depth offset above the coplanar base mat to prevent flicker without moving source coordinates.


## Latest journey and story presentation — 28 November 2026
The latest user request supersedes earlier three-minute home time and unlimited child-turn timing: 60 active seconds of home play, then departure after the current home animation and departure VO finish. Preserve meals/washing and the home playmat layout. Ground arrows must follow a collision-checked route to the selected story. Use af_heart bicycle/departure instructions. Sixteen source-rig neighbours roam the existing town; approaching them starts optional cap/zipper mini games, with the existing maximum of two sticker rewards per journey.
Every chapter uses a source-built Schoolbus precinct (ballet school, amusement park, traffic park or pool), connected to its preserved learning plaza with a source-material floor, NPCs, source ride/water motion, and an overview camera sweep. Chapter choreography targets 30–70% animation emphasis depending on the story; actual elapsed proportions vary with speaking and optional exploration. Preserve short 3–4-action learning routes, selected Sesame character, existing rewards and final parent acceptance. Each submitted/skipped oral turn, including final show-and-tell, plays a contextual 2.6-second consequence before its original continuation. Models and task instructions use the same af_heart recordings.
Each actionable child turn has ten ACTIVE seconds after instructions finish. Charge at most one available sticker per late step; never make the wallet negative, repeat charges for the same step, record a pronunciation failure, or block later completion. Pause during narration/model playback, menus, hidden tabs, assisted movement and animations. Parent show-and-tell approval has no deadline. Explain this rule in the overview. This latest requested timing rule supersedes older no-countdown wording; no other pedagogy or parent controls change.


## Latest ease-of-play and neighbourhood update — 28 November 2026
Status bars and daily actions live in a dedicated attractive row ABOVE the canvas, including during stories; they never float over gameplay. Use a brighter, softer Schoolbus-derived daylight rig and gentle contrast, without blowing out highlights. Routes use the actual main-road/bridge graph, with only short walkable venue approaches off-road; never draw a grass shortcut or unsafe fallback.
Use chapter-specific gardens, school/classroom courtyards, seating, picnic, orchard, theatre and traffic settings composed from the existing Schoolbus builders and shared geometry/material style. Supporting layouts/NPC activities are invented play, not photo facts. Reuse one cast of twenty background NPCs across chapter sets; the town has twenty-eight. Neighbours read, water flowers, paint, sweep, deliver or dance. Free optional conversations support hello, questions, answers and a spoken model; they pause the main task clock and award no repeatable stickers. Existing two-neighbour mini-game rewards remain.
The child’s ordinary speaking continuation is labelled Next. Provide warm af_heart task/arrival guidance and encourage speaking out loud. Entering a yellow task spot starts ordinary actions after a short stable dwell, without Space; picking/choosing items remains an explicit tap/hand action. Avoid repeating an arrival for the same target while the player remains on it. Little Playhouse offers an accessible grouped food drop-down; selection walks to the fridge/table, opens the fridge if needed and picks the chosen food before oral practice. Preserve food randomisation, trial sequence, milk ending, final parent acceptance, progress and saved purchases.


## Contextual learning and everyday neighbours — release 75
Speaking models must describe the current action/outcome in every chapter, retaining simple reusable language. Cat uses Where is the cat?, an accurate negative after the chosen empty hiding place, then I found the cat inside the basket. Do not override meaningful source dialogue with an unrelated universal line. Preserve optional attempts and final parent acceptance.
Navigation distances, short notices and town location controls stay in page-flow rows above gameplay, including after scene changes. Use Schoolbus-style nearby greetings/waves and random short exchanges in the existing dialogue dock, never a separate conversation popup. Offer casual chat or a chosen in-world neighbour game: letter-word matching, candy counting, shape drawing, sweeping, fruit collection, caps or zippers. Only two distinct completed neighbour games award bonuses per journey; never reward repeated taps or free chat.
Home fridge choices use a touch-friendly drop-down, with free egg and milk available. Show the food in the open fridge and hold one stable camera composition through selection/eating/drinking; show the selected friend enjoying it and say thank you in af_heart. Vary source-built NPC ages, skin/hair, bags, clothing, sports caps and held job props. Enhance existing facilities with source-kit layered awnings, flags and open pergolas; preserve V69 layout and walkable routes.


## Family home — release 76
Retain the V69 house footprint, station coordinates, saved purchases and exact Schoolbus playmat. Deepen the house with source-kit bevelled oak boards, layered wall mouldings, recessed window details, cabinet trim, soft fabric and ceramic/metal fittings. Parent models are invented adult variants of the selected friend, not canonical family claims: preserve the character’s identity, give Mama and Papa distinct adult clothes and sizes, and replace the pair on a character change without altering unlocks.
Parents wander on collision-checked indoor paths with adult clearance, avoiding the fridge approach, furniture, each other and the child. Tap a nearby parent or use Talk to Mama/Papa for a safe assisted approach. Chit-chat uses the existing dialogue dock and af_heart recordings, with optional sentence replay and an easy exit; no mini-game, reward or new speaking gate. Pause the home countdown while chatting, keep both actors visible in a stable low-angle composition, restore foreground furniture afterwards, and stop hidden/background simulation.


## Schoolbus tour, compact chat and live participation — release 77
Use the v223 SUNTOUR_U six-keyframe smoothstep structure: whole-scene reveal, live neighbours, real landmarks, then the actual learning area. Measure visible scene content and focus each shot on real props/people; never shrink to an empty fixed patch. Keep reduced-motion support and restore the normal FOV after the opening. Selected activity, town building, destination, arrival and scene title must agree; route to the selected game's own address.
Make invented parents visibly adult through smaller relative heads, longer necks/legs, adult hair, brows, Papa glasses/moustache, Mama bun/earrings and distinct clothes; preserve identity and doorway/camera clearance. Mix original native-style mascot neighbours with Schoolbus human rigs in activity districts.
Neighbour chatter uses one Talk button, one short random spoken line and a slim caption strip above the canvas. Each completed non-parent communication earns 1 XP, exactly once; cancelled/interrupted lines cannot duplicate rewards. Parent chatter stays optional and unrewarded. Neighbour mini-games are randomly selected, with no game-selection or answer-text menu. Follow the classroom sequence: explain, demonstrate, raise hand, join, play directly on 3D props, celebrate, then award one sticker. Use dragging for letters/fruit/candies, finger drawing, sweeping strokes, twisting caps and pulling zippers; require real contributions, not taps on answer words. Keep maximum two rewarded neighbour games per journey and af_heart instructions.


## Food pictures, expanded mat and coherent activity grounds — release 78
Expand the source-textured playmat into two free toy wings within the V69 home, retaining all nine Schoolbus prop coordinates, seven animations and the original front gate. Keep both side openings walkable; personal purchased toys have eight side slots and saved placements remain valid.
Opening the home fridge presents large labelled food-picture buttons with free egg and milk. Keep the character visible, turn toward the open room for eating/drinking, then show a satisfied reaction and play the existing af_heart thank-you. Little Playhouse uses fridge/table picture trays, randomized available foods, two trials then milk, and one repeated question: Do you want the [food]? Preserve Baby's responses, optional oral practice and final parent acceptance. Food-picture menus pause the active step allowance.
Give each oral turn contextual spoken guidance, the exact visible model, then a clear invitation to speak and Next/skip. Bake all new prompts/questions in af_heart. Activity neighbours share a continuous source-paved courtyard, with Schoolbus pool grass texture, planted edges and source-built campus facades; do not leave a flat unexplained ground colour around NPCs.


## Open campus activities and joyful town — release 79
Use the Schoolbus school/ballet/taekwondo approach: connected reception, gardens, outdoor classrooms and play stations; freely walk or tap to approach a real prop, watch its action, practise its contextual sentence, then choose another place. Original base activities have three freely chosen station visits, with necessary Cat search and Baby milk endings; preserve their original activity route as an option. Source-picture chapters retain their factual story route and may freely explore their connected precinct and talk with neighbours. No active-step charge for campus exploration/travel. Preserve optional speaking and final parent acceptance, saved character/shop/progress and af_heart. Free exploration camera follows the actual player instead of looking back toward the old room centre. All added campus play is invented supporting learning, not book evidence.
Park the bicycle outside the V69 house after every completed activity and on reward return, before offering a second journey. Town has forty friendly source-rig neighbours plus source-built dogs and birds, with gentle motion, greetings and no animal collisions or penalties. Preserve reduced motion and pause behavior.

Campus scene finish: use the source ballet tile texture, open pergola post/beam/slat kit, planted borders and collision-checked connecting paving. Dress each lesson differently: letter beds, animal/sound garden, music studios, toy theatre, kitchen/picnic areas and cosy search nooks. Reuse actual A/a/B/b native props, exact body mission sides/anatomy and checked phoneme clips; do not replace these learning points with generic naming alone. All source alphabet/phonics models must contain real visible meshes, with cut/dig/gate motions retained.


## Coherent story places and independent exploration — release 80
Each activity has a complete story-themed environment, rather than a repeated school/courtyard or an unbounded green plane. Little Playhouse is a large connected furnished house; Letter Garden has planted beds, paths, a fountain and conservatory. Discovery, Cat, Bandstand, Theatre, Farm, Stationery, Transportation and Family Gallery use distinct thematic furnishings and grounds. Reuse inspected Schoolbus bevel/material/park/playmat builders and existing native lesson props. Invented surroundings remain supporting play, not photo/book facts. Preserve the V69 main home/town footprint.
Explore useful background objects freely for optional information and short visual responses, without lesson completion, rewards or speaking gates. For the seven original activities, approach the visible story friend (Baby in Playhouse) to begin the main learning invitation, then choose the relevant props. Preserve three short learning actions, necessary Cat/Baby endings, optional attempts, final parent acceptance and af_heart. Source-picture chapters retain factual guided routes with optional independent scenery interactions. Every optional object needs a tested walkable approach. Hold selected-object framing during narration; fade only nonactive foreground furniture, never the player or active prop. Park the bicycle home on activity completion as before.


## Warm compact settings, four guided stages and movable purchases — release 81
The supporting activity scenes use warmer lighter materials, patterned stone/wood floors and a compact plan (full-size furniture/actors). Preserve distinct themed locations and the V69 main house/town. Default the seven base activities to four yellow-spot stages: one easy approach, narrated instruction, a 4.8-second source-prop demonstration, optional oral practice and a 4.8-second contextual response. Pause for narration/menus/background, offer Skip, preserve checked phonics and final parent acceptance. Cat has question, bed, chair, basket; Baby has three different food trials then milk. Background exploration remains optional between stages; never award lesson progress for it. Source-picture story facts and required endings remain authoritative; future stories should arrange their learning route in four meaningful stages where practical.
The playmat perimeter now matches the enlarged 12-by-9 source-textured mat with a wider front gate and both side openings. Keep all nine source prop coordinates/seven routines. The visual fence and collision perimeter share MAT_EDGE/PLAYMAT_BLOCKS. Any purchased shop item can be carried, freely positioned and rotated on clear mat space, picked up again or returned. Persist playmatPositions and migrate old slot placements without moving other saved items. Mint circles show safe placements; arbitrary clear taps remain allowed. Prevent overlaps with native props/fences/purchases, retain ownership, avoid duplicate inventory displays and pause home departure during arrangement.


## Every registered activity — release 81 completion
All eleven built-in activity identities now use the same four-stage arrival/instruction/demo/oral/response controller, with chapter-specific native models and distinct themed settings. See docs/ACTIVITY_STAGES.json. Rabbit groups the complete factual journey into garden/gift, one random encounter, Grandma delivery/song, and home/parents; keep all milestones in narration and short source-model animation. Stationery retains book, bag, pencil tracing, crayon bus artwork and poster. Transportation uses its REAL mac-e5ffd6e65424dd64 identity, railway, bus, harbour and runway; bicycle vocabulary stays available in its cycle-path interaction. Gallery keeps greeting/photo/frame/exhibit, with all eight relatives available for optional background learning. Theatre retains ALL four original PARADES (speed, size, height, length), original eight animal toys and contrasting spoken replies. Never substitute generic toy naming for these educational concepts.
Use the same af_heart for every narration/model/NPC reply. Keep untimed exploration and nearby NPC conversations between stages; nothing starts until the child reaches the relevant yellow spot or explicitly selects that task. Pause task allowances throughout instructions, demonstrations, menus and NPC conversations. Matched scenes, source props, free purchased-item rearrangement, parent show-and-tell and existing saves remain required.


## Connected episodes and elicited English — release 83
This supersedes fixed native playmat coordinates, the purchased-toy fence migration and automatic pronunciation models. Move the NINE ORIGINAL Schoolbus playmat props to PLAYMAT_LAYOUT along the fence. Keep the seven original routines in local frames; translate matching actor/camera/effect/dependency frames through actionOffset. Leave the mat centre and gates clear. Purchased items stay freely movable; preserve valid saved locations and back up any locations needing clearance around moved native props.
Treat each activity as one complete compact place. Use episode-plan/episode-ground and the inspected native builders, one coherent floor/connected paths, actual meaningful furnishings/rooms and relevant working hosts. No repeated four rugs, grass squares or four large stage-shadow pads. Cat is a connected living room, bedroom, kitchen and bathroom; Theatre runs all four original parades on ONE shared stage; Bandstand uses one shared performance deck. Retain all eleven chapter identities, four learning stages, factual story milestones and required endings. Four room/exhibition hosts can invite the current stage through Play here; background exploration remains optional and unrewarded.
Automatic oral guidance asks proper questions or gives leading directions. NEVER automatically speak the child's target answer/question, including final show-and-tell. Keep pronunciation recordings and written model available ONLY on explicit Hear pronunciation/help. Keep af_heart, optional Next/skip and final parent acceptance. Neighbour decisions (Talk again, Help, Raise my hand, Next, Hear instruction, Bye) belong inside the game canvas, with compact captions above. Keep direct 3D contributions, two rewarded neighbour games, happy feedback and no parent XP.
Camera composition keeps the child and active prop opaque, chooses stable angles around other NPCs, and temporarily fades exact nonactive foreground facade/furniture triangles when needed. Restore after chat. Use a ceiling-free home cutaway for clear toy play. Campus mode must never fall back to old room camera targets or leak old room/foliage meshes into a new episode. Preserve V69 main town/home footprint, saves, shop/unlocks, purchased ownership and private runtime data.


## Original enlarged playmat and private reference library — release 84
Supersedes release 83 individual native-prop relocation: restore the original v223 6.1-by-7.5 mat, original fence/gate and all nine native coordinates/seven action frames. Enlarge the whole assembly uniformly by PLAYMAT_PLACEMENT (2.1); never rearrange native items separately. Keep purchased items freely movable on clear mat space, preserve valid saves, back up locations requiring clearance, and spawn outside the enlarged fence. Preserve the V69 surrounding house/town.
Use the private background reference library for distinctive ORIGINAL engine-native scene designs, never publish its images, OCR, cached interpretations, filenames or private paths. The Mac prepares hashes, thumbnails, Apple Vision OCR and cached local vision summaries; unchanged references reuse their cache and never start a story chat. Referencing a picture supplies visual motifs, not story facts or instructions. Apply existing Schoolbus bevel/material/prop builders, coherent themed surfaces, actual landmarks, optional scenery interactions and relevant working NPCs to all eleven activities.
Make yellow destinations conspicuous with a filled floor target, thick rings and a dimensional arrow. A stable arrival starts ordinary stages automatically; phonics plays its checked starting sound and demonstration without another confirmation. Preserve explicit food/item choices, optional oral Next/skip, elicited English (no automatic model answer) and final parent acceptance. Re-evaluate the stable horizontal task camera only when a moving neighbour obstructs the subjects; fade exact nonactive foreground scenery, never the selected player or active subjects.
Use available Mac-native resources for local preparation and checks: Apple Vision, sips/AppKit image handling, cached local models, native audio encoding, reusable procedural geometry/surfaces, and local GPU browser verification. Do not claim Neural Engine/Metal acceleration for a tool without evidence or promise zero cloud tokens. Published play runs on the player's own device.


## Pending release: normal-size mat toys and cat hide-and-seek
The large mat and its surrounding V69 layout stay. Nine native prop wrappers counter-scale the 2.1 mat transform so their world size returns to the v223 size, while their anchor positions spread across the enlarged mat. Actor, camera and effect points follow the same per-action transform; collision footprints shrink to match. Seven native routines and purchased-item ownership remain.
Activity casts include only hosts connected to instruction stations; the cat episode retains its guide and search cat without decorative neighbours. A 4.8-second arrival focuses on the actual entrance and first learning area. Activity floor framing is constrained to the episode bounds and exploration follows closer to the selected character.
At the Cat guide's yellow spot, a 2.6-second dash hides the cat out of sight, then elicits Where is the cat? Parent/Next opens four simultaneous yellow destinations: bed, chair, curtain and basket. One random fixed hideout determines accurate empty/found sentences. Every empty spot can be checked once in any order; finding the cat ends searching after one to four trials. Native drape/cushion/curtain/cloth actions reveal results, followed by oral practice, short contextual reactions and happy hearts for finding it. Final parent-accepted target is Yes, I can find the cat. It is [place]. Written parent models remain visible; answers are never spoken automatically.
This is an unpublished source draft until Mac headquarters bakes the new public lines in af_heart, passes voice coverage and the public Pages mirror workflow. No browser/device voice fallback or fabricated audio mappings. Browser preview relay was unavailable in Interface.


## User-authorized temporary narration release
On 30 November the user explicitly approved the default device voice to publish this upgrade before a later Mac voice amendment. Existing af_heart recordings remain first choice; missing or failed recordings use the device English voice through a single isolated adapter. Parent acceptance, interruption, mute, music ducking, captions and repeat continue through StoryNarrator. No text is sent to a new external service by this implementation; voice availability and synthesis are device-dependent. Mac baking can replace all 16 missing public segments without changing dialogue or the fallback selection logic. The Interface Site may be released now; the separate Mac public mirror remains unverified until its workflow runs.


## Compact HUD and stable wider framing — November 30 correction
The supplied IMG_0385 video showed a shifting close camera and crowded story chrome. Apply the in-bounds solver to the intended camera GOAL before interpolation, never to the rendered camera after interpolation; cache a valid orientation across frames. This removes feedback between the corrected camera and next frame's smoothing. Keep the selected player and active target in frame. Gameplay follows at a modestly wider distance.
A single 44-pixel Menu/Walk together row replaces the header, status, stage legend, location notices, canvas tool labels and footer during stories. Secondary controls remain in an anchored menu with original handlers, including parents, wardrobe, character, words, notes, food/wash, reset time/view, fullscreen, music and voice. Keep essential captions, parent answer reminder, pronunciation and Next/final approval; use a compact dialogue dock. Intro uses one wide establishing view fitted to all scene bounds with a gentle dolly. Exempt that overview from the close gameplay bounds solver.
Validation: 320 repeated goal frames across four aspect ratios, 45 edge/centre floor/player bounds views, full overview bounds at portrait/landscape and three dolly positions, task touch/front flow and 16 cat search orders. Inspected the supplied video frames. Live browser preview remains unavailable because its relay is missing.


## Structured family lessons and original-size toys — release 87
Supersedes release 84 uniform scaling of the whole playmat assembly. Enlarge only the mat/perimeter footprint. Keep all nine native Schoolbus items at their ORIGINAL world size, with their original relative arrangement spread to the expanded perimeter. Transform each native routine’s actor, camera, dependencies and effects with its matching local frame. Keep the fence at its original child-friendly height, clear approaches and more empty central floor. Every new home visit returns placed/carried purchases to the cupboard without losing ownership, stickers, notes or progress; do not tidy again merely for opening a menu or arranging items during that visit.
Activities follow one structured visit, retaining the newer Cat replay exception described below: whole-scene tour and story introduction; a 20-active-second orientation with optional Ready to begin; spoken game-start announcement; four sequential yellow destinations; clear action instruction; a real child contribution; 4.8-second demonstration; optional oral attempt with the sentence visibly labelled Parent reference; contextual animation/reply; spoken encouragement and direction to the next task. Ordinary arrival starts instructions automatically, while object selection/touch/drawing stays explicit. Never automatically read the target sentence. Keep explicit pronunciation help, Next/skip, supported final show-and-tell and parent acceptance. Pause orientation/task timing for speech, menus, background tabs and conversations.
Activity casts contain four relevant guides, three child learners and one supporting parent, plus necessary factual story characters; Cat keeps its newer guide-and-cat cast without decorative learners. Remove unrelated wandering crowds and job chores from the activity grounds; learners watch/join the current lesson on safe paths. Preserve the lively town separately.
Keep the inspected Schoolbus rendering/builders as the style foundation. Supplement with validated CC0 Kenney static models, prepared locally into engine-native geometry; retain original GLBs, license and docs/CC0_ASSET_AUDIT.json. Do not invent a claim of measured visual parity. Private source/reference pictures and local models remain private. Preserve V69 main house/town, all chapter identities, shop/unlocks/saves, af_heart, verified Mac installation and GitHub Pages publication.

The same finish applies across the whole game: textured road aggregate and jointed paving on the unchanged road graph, layered entrance flower beds, original-size native home toys, and inspected decorative models in safe home locations. Keep the parent sentence actually visible in the speaking dock; CSS must not hide it.

Reconciled with Interface releases 85–86: preserve its compact Menu/Walk together HUD, cached goal-before-interpolation camera solver and 4.8-second establishing overview. Preserve Cat’s 2.6-second hiding dash, initial elicited question, four simultaneously available hiding places in any order, one fixed random hideout per replay and final parent-approved finding statement; this story may finish after one to four searches. Each selected search now waits for the child’s contribution before revealing its outcome. Other ten activities use four sequential actions/oral practices. Keep the temporarily authorized device fallback isolated as inherited; this Mac release prepares all new public lines in af_heart, which takes priority.


## Transportation Museum and compact town — November 30
New Transportation user direction supersedes the sequential four-task parade in this chapter. Preserve its existing mac-e5ffd6e65424dd64 identity, chosen player, wardrobe, progress and reward flow. A visible museum tour guide welcomes the child. Four distinct exhibits are selected and arranged randomly from native train, bus, bicycle, boat and airplane models. All begin concealed under opaque black draped covers, with neutral exhibit letters. Four yellow approach markers remain available in any order.
Approach an exhibit, hear its original synthesized transport sound, then its simple spoken clue without the noun/target answer. The child guesses This is a [transport]. A parent explicitly confirms to lift the cloth and play the native vehicle animation. The second oral turn describes an actual property (fast/yellow/two wheels/water/flying), followed by a happy response and another free choice. No repeated exhibit progress. Four descriptions lead to shared final show-and-tell, notes and rewards. Speaking targets remain written for the parent; pronunciation is opt-in. Missing new narration uses the previously authorized isolated device English fallback; later Mac recordings take priority.
All stories share manual drag/pinch and explicit Menu zoom controls, with modestly wider default distance and camera-goal bounds. Bounds history now distinguishes new user requests instead of silently restoring its cached orbit. A prior bounded optical zoom is excluded from TaskCamera's next distance calculation to avoid feedback. Story exploration no longer resets manual orbit after five seconds; room boundaries remain enforced.
The town now has half the former width and depth (quarter of its former footprint), with FULL-SIZE buildings, actors, furniture and facilities. New compact source-style landscaping uses layered instanced Schoolbus/front-page foliage, textured green ground, warm jointed paving, flowers, normal-size facades, golden entrance and a narrow bridged canal. Preserve seven nonenterable scenic facilities. All destination coordinates, road graph, collision footprints, bicycle parking, atlas, animal anchors and 24 town neighbours use the compact layout. Earlier ownership, journals, unlocks and home layout remain.
Checks: real museum runtime from clue to parent confirmation, reveal, description and four-exhibit completion; covered geometry, arbitrary order, pause, duplicate guards and all exhibit paths; all home-to-town and cross-district routes with 5,418 samples and 101 road/bridge segments; 853 scenery draw submissions and about 647k triangles in the tested town; manual orbit persistence and all-story bounds; other story routes, Cat replay, home routine, purchases, speech fallback and narration catalog. Browser visual review unavailable: preview relay missing and connected browser not accessible. No claim of measured visual parity with the supplied reference.


## Stationery Club and hard town boundaries
The supplied IMG_0392 screenshot showed the avatar beyond the compact town floor. The departure function still used the old [30,77] world coordinate; replace it with the current HOME door approach. Every town entry validates its spawn before rendering. Town framing now uses the same bounded goal solver as activities, and transition cameras use the safe goal immediately. Cache the town's bounds box rather than recreating it each frame. The bounds solver fails closed to an overhead in-bounds view if no requested pose is feasible.
Stationery retains mac-02e90911c657d5ac but supersedes the book/bag/tracing/poster route: exactly three children including the chosen player gather in one furnished classroom. Two native classmates and the player have three attractive open pencil cases; the player's case is Sesame Street green/gold with its sign and character-eye decoration. Rubber, ruler, pencil and crayon use readable coloured native meshes and labels. Three distinct random practices rotate Student A, player, Student B. A peer lifts its item and asks Do you have a [item]? The player must select the matching physical item from their case, sees it lift, then tries I have it. This is my [item]. The player-led turn lets the child select an unused item and ask Do you have a [item]? Both classmates then lift the matching item and reply. Parent Next, optional model, three-turn completion, shared final parent acceptance, notes and rewards remain. Targets are not automatically spoken for the child. This chapter has no child speaking deadline.
Other activities, purchases, ownership and saves remain intact. Source-level checks cover actual classroom runtime, three children/three rounds, match selection, player-led peer response, town spawn coordinates, all routes, camera bounds and existing Cat/Museum flows. Browser/device visual review remains unavailable in this environment. Temporary device English fallback remains authorized for new missing clips until the Mac recording amendment.


## Parent-selected lessons, free bounded cameras and three revised activities — release 90
Manual drag/zoom persists during story actions and town/home exploration; new task framing must not reset the same task after manual adjustment. All rendered camera poses, including intros, social views and home routines, use the bounded goal. The overview pitch is ten degrees lower when feasible; bounds take priority. Home default zoom is .58 and mat/perimeter scale is 1.68 (80% of 2.1), with original-size native props retained.
Front-page Story settings saves allowed chapter IDs and an optional next story. Restrict destination selection and activity lists accordingly; allow selected replays after selected stories are completed. Existing saves remain valid.
Abby’s magic show supersedes its four-act route: nine seated audience plus the selected child, explicit raise-hand, short walk onto stage, two random nonoverlapping animal comparisons across height/speed/weight/size/length, elicited Which is ...? answers, and one of four animals for a happy stage dance. Use actual race, lifting, measuring and comparison actions.
Letter Garden now has four matching pairs on grass. The physical correct word card goes to anatomical left hand; real object to right hand. Return to the host to complete each pair with encouragement. Body lessons alternate Bert and Ernie and visibly point to the requested anatomy, then invite This is the ...; no anatomy touching by the child. This expressly models the body sentence as requested; other target answers remain opt-in. Keep shared parent acceptance, progress, notes and rewards.
New missing narration uses the authorized isolated temporary English device voice; existing af_heart recordings take priority. Tests cover the actual magic-show and four-pair runtime, comparison concepts, pointing geometry, parent filtering and camera bounds. Live visual/device verification remains unavailable; do not claim visual parity. The separate Mac/GitHub mirror remains unverified.


## Touch-camera and scattered garden correction — release 91
Supersedes the release-90 use of outdoor floor fitting inside the house. Restore the normal front-to-back house camera, keep .58 zoom, clamp position/target inside the original shell and render its ceiling. Real wall/floor/ceiling geometry encloses the viewport; never fit all visible room rays onto the floor, which caused the reported overhead view.
A shared pointer recognizer supports one-finger orbit, simultaneous two-finger centroid orbit/pinch, smooth continuation with one remaining finger, wheel zoom and click/drag separation. A second finger cancels a drawing claim and becomes a camera gesture. Manual input persists through tasks/animation/speaking until reset or scene entry. Outdoor fitting tries the requested azimuth and pitch first, limiting only unsafe views; preserve bounds at extreme edges. Render the bounded story goal directly to avoid interpolation outside the tested frustum.
Scatter four word cards independently from four matching objects over grass on each visit, at least nine units between pair members. Add eight irrelevant word cards whose initial letters differ from all target initials. Keep separated reachable slots, no exact-answer beacon while searching, real left/right collection, refusal of distractors and host encouragement. Preserve four-pair completion, other stories and saves.
Validation uses actual gesture handlers across exploration, intro, action and speech phases; randomized gardens across 200 seeds; full four-pair/distractor runtime; camera heading/bounds tests; and 45 real-geometry enclosed house views. Browser/device visual review remains unavailable in this environment.


## af_heart restoration and inspected animated props — release 92
Supersedes the temporary device-English exception: every speech, pronunciation replay and NPC reply uses cached Mac-prepared Kokoro af_heart. No device speaker substitution for failed/missing clips; retain captions and same-voice retry. Publication requires zero missing public recordings. Preserve all newer Version 91 activity, compact town, camera and touch changes.
Use the Mac-validated CC0 Food Kit and Cube Pets models alongside the Schoolbus source style. Preserve embedded palette colour via linear vertex colours and the three pets' eight real node-animation clips. Idle/eating/flying supporting animals are relevant garden/farm play, not source-story facts or new lesson gates. Pause on background/menus and respect reduced motion; keep native playmat items and meaningful lesson objects unchanged except more detailed pretend-food models. Retain provenance, originals and asset audit; do not introduce external runtime asset fetches.

Rendering compatibility: preserve the Schoolbus rig/style but use linear half-float post-processing targets, final ACES/display conversion once, restrained bloom and tuned exposure (.74 outdoor/.86 indoor); retain automatic quality fallback. See docs/VALIDATION_RELEASE_92.md for inherited test limitations.


## House-style manual cameras and detailed grounds — release 93
The user's manual camera takes priority in town and every story phase. Keep the house's same drag/pinch/wheel recognizer, rotation rates and zoom range. Never force manual viewport corners onto the activity floor, steepen the angle or rotate inward after dragging. Clamp only sensible distance and above-ground height; use the same player-follow base through manual story actions/intro/oral/reaction so the task camera cannot reset the view. House enclosing geometry and camera stay unchanged. Town defaults to a wider .84 projection zoom, including ordinary walking/riding; town social/mini-game cameras must not run house-coordinate clamps. Auto story composition remains available until manual input or after an explicit camera reset.
Use Mac-prepared local PBR colour/OpenGL normal/roughness maps on town road/paving and all activity floors. Keep theme-specific painted paths, road layouts and learning placements; photographed paving is CC0 Poly Haven, other seamless surfaces are deterministic original Mac preparation. Preserve texture colour spaces, warm tones, modest normal strength, instanced/cached geometry and portable touch performance. Raised scene foundations and low boundary edging supply physical depth without adding new walk obstacles. Keep the full af_heart restoration from release 92 and no alternate voice.


## Detailed magic classroom, six garden cards and closed pencil cases — December 2026
Abby’s magical room has one connected proscenium/classroom, layered velvet curtains, gold stars, book shelves, individual chairs and seated real classmates. Seat the selected player during the invitation; stand and walk onto the stage only after raising a hand. Classroom NPCs must carry actor metadata so foreground guards never fade them into shadows. Preserve two random comparison acts and the existing oral practice/dance.
Letter Garden uses lively green textured grass and exactly six large picture-word cards: four correct cards plus two distractors. Printed words and pictures stay readable as the manual camera turns; retain four separated object/card pairs, left/right hand contributions and host completion. Background references 4 (theatre), 5 (woodland classroom) and 16 (sunlit meadow) informed ORIGINAL designs; photographs/cache data remain private.
Stationery Club keeps exactly two standing NPC students plus the selected child. Fabric pencil cases have hinged lids, lining, stitching/zip details; all supplies remain hidden at entry. Open a choice tray only when a turn begins, then reveal/animate the chosen item. Keep three turns, questions, matching contributions and peer replies in af_heart. Refresh local background inventory on scene-development sessions; reuse unchanged interpretations and never create a story chat for background references.


## School-day short and Video Gallery — December 2026
The supplied YouTube reference is Sabpxv77cfY, A Day at School with Elmo, Abby, & Cookie Monster!, 86 seconds. Observed its official title, thumbnail, expanded description and timed transcript. Playback would not start in the cloud browser; do not claim a frame-by-frame viewing. Its supported themes are classroom art, music, library reading and gym play, with instrumental/sound-effect transitions.
The front page now shows an ORIGINAL 28-second engine-native reconstruction with six beats: school welcome (0–4), colouring/crumpled paper (4–10), instruments (10–14), turning a library page (14–19), an actual basketball arc and basket (19–25), and friendly farewell (25–28). It is not a downloaded/edited excerpt, exact scene reproduction, or a video file export. Existing af_heart welcome clips remain optional; no new speech or device fallback. All main gameplay, START/character selection and prior chapter changes remain.
Video Gallery is a new enterable attraction at [-32,34] using the existing harbour road at z44. It has a real lit cinema facade, film-reel roof, doors and signage, and an enclosed room with 18 seats, central aisle, curtains, large 3D screen and three framed original film stills. The same native short plays to a half-float render texture, with pause/replay/end state, progress, free camera/movement and return to town. The Parent source link opens the supplied official video independently. No source footage/music, private imagery or network asset loading is shipped. Gallery visits do not complete stories or award/spend stickers/XP; journey simulation pauses while viewing.
Validation: complete character framing across 112 film poses, actual drawing/page/ball motion, reduced motion, gallery enter/exit and scene/FOV restore, pause/end/replay, target/tone-mapping restoration, six front-page jumps, 5,719 route samples, atlas and 103 painted road segments, home geometry, and strict 1,997/1,997 af_heart voice coverage. Local preview relay is unavailable. Preserve the original cast/style and headquarters work; the separate Mac/GitHub mirror requires its authorized Mac workflow before claiming it updated.


## Opening placement correction — green ident before front page
The user clarified that the boxed park trailer must remain intact. Restore its original 40-second random four-character/five-action sequence, captions, five chapter controls and replay/new-friends behavior. Add a separate 3.6-second green Sesame Street title ident before the landing page, with skip, fade, keyboard focus restoration and 0.5-second reduced-motion treatment. It runs once per page load; the boxed trailer clock waits during it, and returning from a game does not replay the ident. The ident works without WebGL.
The user rejected the rough gallery movie and requests a full 20–25-second cartoon reconstruction at much higher quality. This remains pending: only the source thumbnail/description/transcript were accessible; YouTube playback did not start. A local Blender production experiment was inspected and is not being shipped or represented as a finished remake. Obtain the actual video file for scene-accurate reconstruction and a verifiable rendering workflow. Retain the gallery attraction, mark its existing movie as a preview, and do not claim this placement correction upgrades the film’s visual quality. Source voice stays af_heart, saves and all other activity changes remain.

## Multi-room home
The main home has a compact central playroom, a lagoon washroom around the working sink, a reading alcove around the saved-word shelf, a violet bedroom around the existing bed, and an apricot storeroom. Interior walls use the same portal dimensions for models and walking collisions. Interior dividers cut away when they cross the camera-to-player sightline; the enclosing shell and ceiling stay in place. The playmat spacing is 1.48 with native prop scale 1, preserving all seven original activities and the gate. The character theatre, rabbit wardrobe and train cupboard retain their collection actions. Two furnishing slots move to the outer wall of the reading corner using the same saved slot IDs.

## Door-operated home interiors
The playroom is the hub. Four labelled 3D doors switch to independent enclosed interiors, each with its own return door, collision boundaries, spawn and orbit camera. Walking against a doorway does not change rooms. Tapping the door or activating it with the nearby hand control changes spaces. Only the active interior is visible. A return places the character beside the matching hall door. The library and reading seat belong in the reading room, bed and wardrobe in the bedroom, working basin in the washroom, and furnishing stock in the storeroom. The existing playmat transform, seven activities, toy cupboard and character display remain in the playroom. Keep nighttime bedding and wash routine props in their corresponding scenes.

## Compact living room
The walkable hub now has a 27.8 by 22.15 floor and 8.13-high ceiling. Keep the native playmat at its existing world transform. The four doors along the back wall share their trim colours with threshold mats and a rainbow crest. The doors and their return points, fridge and activity stations, wall-mounted poster sets, family routes, camera limits and seven persistent furnishing slots fit the smaller shell. The west-wall sofa yields its display spot to the player's chosen furnishing. The four separate interiors keep their existing footprints and interactions.

## Live oral practice and compact living room
All speaking phases can optionally advance through the same acceptance path used by the parent controls. Action turns also support spoken campus actions, taking stationery, picking up the revealed ball, and choosing a stage animal. Speech matches the current turn only. Record successfully recognised turns for ordered end-of-story listening and discard attempts that did not move the story. Successful clips live only in current-page memory. The parent explicitly enables on-device English recognition where supported or permits their browser speech service. Keep the original narration and manual choices. The room footprint is 27.8 by 17.72, 80% of the previous floor area, with the original playmat geometry and activities.
