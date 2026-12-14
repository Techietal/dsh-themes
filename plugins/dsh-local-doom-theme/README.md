# dsh-local-doom-theme

Latverian obsidian, emerald, and antique-gold dark theme for DeepSeek Harness (`dsh`) Web GUI, featuring a proactive miniature Doctor Doom companion who patrols box ledges, leaps between cards, flies through open gutters on boot jets, and performs dramatic window-jump dives to the bottom of the window.

## Doctor Doom V2

Option+Shift+D (Alt+Shift+D) toggles focus mode. The browser remembers this setting. Option+D outside editors triggers the dive.

The companion watches visible DSH interface state through chat and tool attributes and English or Chinese stop controls. When activity ends, the clasp flashes emerald or amber if the last observed tool result was an error. Cancellation also ends activity. Hidden or very brief tool transitions may be missed.

The theme switcher embeds this client with window.__ModuleLoader__ replaced by __LOCAL_LOADER__. Keep both copies synchronized.

### Landing surfaces

Doom walks on New Session, the bottom border of the Chat and Trajectory header, user bubbles, block code and the message composer. Patrol routes favor less visited surfaces and sections. Walks, hops, teleports and short levitations can happen between flights. Automatic dives and Option+D use the window floor only for a 2.2-second kneeling landing. A dive follows the screen direction Doom faces at takeoff and lands in the matching gap beside the composer. If the composer is hidden or there is too little room, the dive is skipped. Doom then flies back to a supported surface. Double-click summons him to the nearest supported surface.

During generation Doom observes with folded arms, paces after 5 seconds where there is room, levitates after 15 seconds and studies a hologram after 30 seconds. Automatic dives wait until normal patrol resumes. Ordinary text, inline code and tool status labels are excluded. If all surfaces disappear the companion waits offscreen.
