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

To take the new probes out again, press Ctrl+Z or delete the object "Light Probes (grid)" and bake again.

Your floors need colliders, because that is how the tool finds out where players can stand.

## SECTOR Hierarchy

The bigger an avatar or a world gets, the harder it is to find anything in the Hierarchy. Sector shows with icons what every object is, draws lines between them and turns your avatars and main folders into coloured bars. Small signs warn you about missing scripts, prefabs and links. A bar at the bottom takes you back, up and to your favourite objects.

1. Open your avatar or world project in Unity. The Hierarchy has its icons, lines and coloured bars right away.
2. The bar at the bottom of the Hierarchy shows where the selected object is. Click on any part of it to go up. "<" and ">" take you back and forward through what you selected.
3. The star in the bar keeps the objects you need often. It also lists what you selected before.
4. Move the mouse over an object to see its components as small icons. Click on one to open it. Right click on it to always show it first or to hide it.
5. Hold the mouse over a sign on the right to read what it means.
6. To give an object its own colour, icon or bar, or a line above it, hold Alt and click on it.
7. To find something, press the magnifier in the bar. Type a name or a component, or for example "shader:standard". The list under it shows only objects with one component.
8. In the menu at the top, open Tools > SynthDesign > Sector Hierarchy and then the Display tab. There you can switch every part on and off, choose the row height and the indent, or start with the settings for worlds or avatars.

If you remove Sector, your Hierarchy looks normal again. It never changes your scene and nothing of it is uploaded.

Up to version 1.7 Sector also showed what is connected to what and edited animators. That is its own tool now, called Phase.

## PHASE Animation Editor

To make one toggle in Unity you need animations, an animator layer, a parameter and a menu entry, and all of them are in different windows. Phase makes them for you in one step. It also shows how everything on your avatar is connected, and you can edit all of it in the same window: animators, blend trees, animations, menus and parameters. Everything it makes are normal Unity and VRChat files, so they work without Phase too.

1. Open your avatar project in Unity. In the menu at the top, open Tools > SynthDesign > Phase Animation Editor.
2. The tabs at the top are in the order you need them: Explore, Create, Edit, Test and Fix. What you selected stays selected when you change the tab.
3. Explore shows what is connected to what. Select an object in the Hierarchy or pick something from the list. The sentence above the picture tells you what changes it. Click on a box to go there, "<" takes you back. Nothing can be changed by accident here.
4. Create makes something new. Drag an object from the Hierarchy into the window, or select it first. Choose what you want, for example "On and off" or "Outfits". The picture on the right shows how it will look. Then press "Create" at the bottom.
5. Edit changes what is there. Pick a layer, a blend tree, an animation, a menu or a parameter from the list. Its settings are on the right.
6. In a layer, click on a state or an arrow to change it. Drag states to move them, hold Shift to choose several. Right click on a state to make a transition. You can drag animations onto the picture.
7. An animation opens as a timeline with your avatar above it. Drag the white line to move through it. Type a number to set a key, drag keys to move them and press Del to delete them. "Show curves" shows how the values change.
8. Test lets you try the menu of your avatar without uploading it. This happens on a copy, so your avatar stays the way it is.
9. Fix lists what cannot work and why. Red means that it does not work, amber means that you should have a look. Next to it are the objects your animations lost because they were renamed or moved. Phase finds the new places where it can, and you choose the rest.
10. To use a layer again on another avatar, press "Save as template" in the layer. "Add layer" in the animator of the other avatar lists it.
11. Ctrl+Z takes every change back. Press Ctrl+S to save.

If you remove Phase, everything you made with it stays and keeps working. New files are in Assets/Animations, in a folder with the name of your avatar.

Ctrl+Z takes a new toggle out of your avatar again, but its animation files stay in that folder. Version 1.0 used the folder Assets/Phase. You can rename it in Unity and everything keeps working. The preview does not move PhysBones and does not run scripts. An animator that several avatars share changes for all of them.

## About AI

To be open about it: the code of these tools was partly made with generative AI.

They do not make art, and they never change the look of your avatar or world by themselves. They only do what you tell them to. No AI runs inside of them, and they leave no trace of themselves in what you export or upload.

Please learn how to do these things by hand before you use any tool that makes them faster, this one or any other.
