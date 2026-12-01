# Camera and ground upgrade validation

Includes the unreleased af_heart/model improvements from source 7fe907049fece8be9e8c5f4a0748e54ba87f2da2. The last native Site was Version 91; no Site version was created by the earlier two upload timeouts. Version numbers must come from successful publication.

Camera: 432 centre/edge/azimuth/pitch cases retain requested orientation. Actual browser drag turns tested in town and Letter Garden. Shared pointer gesture tests, house enclosure (45 views), manual persistence, source routes (5418 samples and 101 road segments), museum and stationery-circle runtime pass. Town initial view uses .84 projection zoom; manual story views bypass floor-fitting and keep a player-follow base. Original house control remains intact. Foreground facade fading never hides the player.

Ground: twelve 768px maps, approximately 1.4 MB compressed, checked hashes and colour spaces. Poly Haven CC0 paving; deterministic Mac-generated wood, grass and road. Normal/roughness maps add shading relief without tessellating the walk surface. Theme paths, road/collision graph and learning props are preserved. Scene foundations/boundary edging are below walking obstacle height. Browser town paving renders correctly. Physical iPad testing is still outstanding.

The previous full suite had 11 inherited stale failures, reproduced in an unchanged Version 91 archive; see VALIDATION_RELEASE_92.md. No all-green full-suite claim is made. Current af_heart coverage remains 1968/1968 public segments, with no device voice fallback.
