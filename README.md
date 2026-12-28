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

The bigger an avatar or a world gets, the harder it is to find anything in the Hierarchy. Sector shows with icons what every object is, and turns your avatars and main folders into coloured bars. Select an object and you see everything it is connected to: materials, animations, animator states, parameters, menu toggles, blend trees, PhysBones, contacts, constraints and Udon scripts. Blend trees, states, transitions, layers and parameters can be edited right next to the picture, and Sector tells you where something cannot work.

1. Open your avatar or world project in Unity.
2. In the menu at the top, open Tools > SynthDesign > Sector Hierarchy. The Hierarchy has its icons and coloured bars right away.
3. The list on the left holds the menu, the animator layers, the blend trees, all animations and the scripts. Click on anything to see its picture on the right.
4. The animations can be filtered. "In this scene" is played by something in the open scene, "Elsewhere" only by another file of the project, "Not used" by no file at all. Sector cannot see animations that a script loads by name.
5. Select an object to see what changes it on the left and what belongs to it on the right. "Show steps" draws the whole way from the menu to the object.
6. Hold the mouse over a box to light up everything that belongs to it. Click on it to go there. The mouse wheel zooms and dragging moves the picture.
7. The path above the picture shows where you are, for example avatar, animator, layer and state. Click on any part of it to go up. Without a selection you see the animator of your avatar.
8. "<" and ">" take you through what you looked at. The button on the right opens the thing where Unity edits it. "Show all" zooms out to the whole picture.
9. To edit a blend tree, open it from the list. The editor is next to the picture. You can change the parameter, add, remove and move animations, and set where each one plays. "Hide editor" gives the picture the whole page.
10. To edit a layer, open it from the list. Click on a state or an arrow to change it, drag states to move them, and double click on a state to open it. Right click on a state to make a transition, then click on the state it should lead to. Right click on an empty place for a new state.
11. To edit parameters and layers, open the animator itself, for example "FX" at the top of the Layers list. A new name for a parameter is used everywhere in that animator. Menus and parameter lists keep the old name, so change it there too.
12. Ctrl+Z takes every change back. Press Ctrl+S to save.
13. The Problems list shows what cannot work and why, for example a missing parameter, a transition that never happens or an animation for an object that is gone. Red means that it does not work, amber means that you should have a look. The same marks are in the lists and pictures.
14. Right click on a box for more, such as copying the path an animation needs. You can also right click on an object in the Hierarchy and choose Sector > Show links.
15. To find something, open the Find tab. Type a name or a component, or for example "shader:standard". The list next to it shows only objects with one component.
16. Move the mouse over an object in the Hierarchy to see its components as small icons. A click on one opens it.
17. To give an object its own colour and icon, hold Alt and click on it in the Hierarchy. "Pin" puts it into its own list on the left.
18. In the Display tab you can switch every part on and off.

If you remove Sector, your Hierarchy looks normal again. What you changed in your animators stays. Nothing of Sector itself is uploaded. When you open an animation and the Animator of your avatar is empty, Sector puts the matching controller on it, because the Animation window needs one. Ctrl+Z takes it off again.

Sector cannot see what a script looks for by name while the world is running. "Nothing is connected to it" does not always mean that you can delete an object. An animator that several avatars share changes for all of them.
