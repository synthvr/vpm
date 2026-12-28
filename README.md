# SYNTH tools for VRChat worlds

## Install

1. Open https://synthvr.github.io/vpm/ and press "Add to VCC".
2. If nothing happens, open the Creator Companion, go to Settings, Packages, Add Repository and paste https://synthvr.github.io/vpm/index.json
3. Press Manage Project on your world and add the tools you want.
4. Open the project. The tools are in the menu under Tools > SynthDesign.

## DEAD ANGLE Occlusion Culling

Unity normally draws things even when they are hidden behind a wall. Occlusion culling stops that, so your world runs better. Dead Angle sets it up, bakes it and checks that nothing disappears that players should see.

1. Open your world in Unity and save it.
2. In the menu at the top, open Tools > SynthDesign > Dead Angle Occlusion Culling.
3. Press "Set up, bake and check" and wait. Big worlds take longer.
4. Read the text above the buttons. If it says nothing visible goes missing, you are done.
5. If something does go missing, the Bake tab lists it. Click it to see where it is. Then search for the object in the Objects tab, set it to "Left alone" and press the white button again.
6. Save and upload your world as usual.

To take it all out again, open the Clean up tab and press "Reset occlusion".

Your floors need colliders, because that is how the tool finds out where players can stand.

## BLACKPOINT Avatar Lighting

Baked light only works on things that never move. Avatars get their light from light probes instead. Where probes are missing, avatars look wrong or turn black. Blackpoint shows you those places and adds the probes for you.

1. Bake your lighting once, the way you always do.
2. In the menu at the top, open Tools > SynthDesign > Blackpoint Avatar Lighting.
3. Press "Check". The floor in the Scene view gets colours. Green is fine, amber is too dark, red has no light probes nearby.
4. If you see red, press "Place probes". It lays an even grid of light probes. Probes you placed yourself stay.
5. Bake your lighting again and press "Check" again.
6. If a place is still amber, there is not enough light there. Add a light, or move the slider down if it is meant to be dark.
7. Save and upload your world as usual.

To take the new probes out again, press Ctrl+Z or delete the object "Light Probes (synth)" and bake again.

Your floors need colliders, because that is how the tool finds out where players can stand.

## SECTOR Hierarchy

The bigger a world gets, the harder it is to find anything in the Hierarchy. Sector turns your main folders into coloured bars, shows with icons what every object is, and marks what has a script, is synced, is static or will not be uploaded. It keeps itself up to date while you work. When you move something that a script or an animation needs where it was, it tells you.

1. Open your world in Unity and save it.
2. In the menu at the top, open Tools > SynthDesign > Sector Hierarchy. Your main folders become sectors, which are the coloured bars in the Hierarchy. New ones show up on their own.
3. Press "Sort". You get a list of loose objects and the sector each one belongs to.
4. Untick everything that should stay where it is and press "Move ticked". The objects only move in the Hierarchy, not in your world.
5. To make a new sector, select some objects and press "Group selection". Then press F2 in the Hierarchy and type a name.
6. Drag things around as usual. If a move could break something, you get a warning with the reason. "Put back" undoes it.
7. Before you delete something, select it and open the Links tab. It shows what needs it.
8. To find something, open the Find tab and type a name or a component. "Show only" in the Sectors tab hides the rest of the world while you work.
9. Too much on screen? Switch things off in the Display tab.

To undo a move, press Ctrl+Z. If you remove Sector, your Hierarchy looks normal again and your objects stay where they are.

Sector reads scripts, Udon graphs and animations, but it cannot see everything a script does. Test your world after a big change.
