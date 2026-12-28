# SYNTH tools for VRChat creators

## Install

1. Open https://synthvr.github.io/vpm/ and press "Add to VCC".
2. If nothing happens, open the Creator Companion, go to Settings, Packages, Add Repository and paste https://synthvr.github.io/vpm/index.json
3. Press Manage Project on your project and add the tools you want.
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

The bigger an avatar or a world gets, the harder it is to find anything in the Hierarchy. Sector turns your avatars and main folders into coloured bars and shows with icons what every object is. You can give each object its own colour and icon, find things by component, tag, layer, shader or material, and see which toggles and blend trees change an object. When you move or rename something that a script or an animation needs, it tells you.

1. Open your avatar or world project in Unity and save the scene.
2. In the menu at the top, open Tools > SynthDesign > Sector Hierarchy. Your avatars and main folders become sectors, which are the coloured bars in the Hierarchy. New ones show up on their own.
3. Open the Display tab and press "For avatars" or "For worlds". You can switch every part on and off there.
4. To change the look of an object, hold Alt and click on it in the Hierarchy. Pick a colour, an icon or your own picture. "Pin" keeps the object at the top of the Sector window.
5. Move the mouse over an object to see its components as small icons. A click on one opens it. The box on the right switches the object on and off.
6. To make a dividing line, create an empty object and give it a name like "--- Clothes ---".
7. To clean up, press "Sort". You get a list of loose objects and the sector each one belongs to. Untick what should stay and press "Move ticked". The objects only move in the Hierarchy, not in your scene.
8. To make a new sector, select some objects and press "Group selection". Then press F2 in the Hierarchy and type a name.
9. Move and rename things as usual. If that could break something, you get a warning with the reason. "Put back" undoes it. "Fix animations" keeps the change and corrects the animations.
10. To find something, open the Find tab. Type a name or a component, or for example "shader:standard". The list next to it shows only one kind of object, such as pickups or PhysBone chains.
11. To see what a toggle or a blend tree changes, open the Toggles tab. In world projects it is called Animators. Toggles made with VRCFury are listed too.
12. Before you delete something, select it and open the Links tab. It shows what needs it and which toggles change it.
13. In the Tools tab you can rename many objects at once, put them in order, select alike objects and remove missing scripts.

To undo a change, press Ctrl+Z. If you remove Sector, your Hierarchy looks normal again and your objects stay where they are. Nothing of it is uploaded.

Sector reads scripts, Udon graphs and animations, but it cannot see everything a script does. Test your avatar or world after a big change.
