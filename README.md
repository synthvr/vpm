# SYNTH tools for VRChat creators

## About AI

no AI in art. but why not make our life a little easier.

Generative AI was used in the completion of these tools. I believe in full transparency and I think we should all practice it, so it stands right here at the top.

These tools do the repetitive work that simply has to get done. They make no art and never change the look of your avatar or world by themselves. No AI runs inside of them, and they leave no trace of themselves in what you export or upload.

You need to know what you are doing. Please learn to do these things by hand before you use any tool that makes them faster, this one or any other. The best practice will always be to pick up the brush yourself.

The world is changing a lot. Let's use that to make our lives easier, not harder, and less hateful.

## Install

1. Add the listing. Open https://synthvr.github.io/vpm/ and press "Add to VCC". If nothing happens, open the Creator Companion, go to Settings, Packages, Add Repository and paste https://synthvr.github.io/vpm/index.json
2. Pick your tools. Press Manage Project on your project and add the ones you want.
3. Open them. In Unity, they are in the menu under Tools > SynthDesign.

## DEAD ANGLE Occlusion Culling

Unity normally draws things even when they are hidden behind a wall. Occlusion culling stops that, so your world runs better. Dead Angle sets it up, bakes it and checks that nothing disappears that players should see.

### How to use it

1. Open the window. Open your world in Unity and save it. Then open Tools > SynthDesign > Dead Angle Occlusion Culling in the menu at the top.
2. Press one button. Press "Set up, bake and check" and wait. Big worlds take longer.
3. Read the result. It is written above the buttons. If it says nothing visible goes missing, you are done.
4. Fix what goes missing. The Bake tab lists it. Click it to see where it is. Search for the object in the Objects tab, set it to "Left alone" and press the white button again.
5. Upload. Save and upload your world as usual.

To take it all out again, open the Clean up tab and press "Reset occlusion".

Your floors need colliders, because that is how the tool finds out where players can stand.

## BLACKPOINT Avatar Lighting

Baked light only works on things that never move. Avatars get their light from light probes instead. Where probes are missing, avatars look wrong or turn black. Blackpoint shows you those places and adds the probes for you.

### How to use it

1. Bake first. Bake your lighting once, the way you always do. Then open Tools > SynthDesign > Blackpoint Avatar Lighting in the menu at the top.
2. Press "Check". The floor in the Scene view gets colours. Green is fine, amber is too dark, red has no light probes nearby.
3. Fill the red places. Press "Place probes". It lays an even grid of light probes. Probes you placed yourself stay.
4. Bake and check again. The new probes only work after you bake your lighting again.
5. Look at the amber places. There is not enough light there. Add a light, or move the slider down if it is meant to be dark.
6. Upload. Save and upload your world as usual.

To take the new probes out again, press Ctrl+Z or delete the object "Light Probes (grid)" and bake again.

Your floors need colliders, because that is how the tool finds out where players can stand.

## SECTOR Hierarchy

The bigger an avatar or a world gets, the harder it is to find anything in the Hierarchy. Sector shows with icons what every object is, draws lines between them and turns your avatars and main folders into coloured bars. It works as soon as you open your project.

### Find your way

1. The bar at the bottom. It shows where the selected object is. Click on any part of it to go up. "<" and ">" take you back and forward through what you selected.
2. The star. It keeps the objects you need often. It also lists what you selected before.
3. The magnifier. Type a name or a component, or for example "shader:standard". The list under it shows only objects with one component.

### Read a row

1. Component icons. Move the mouse over an object to see its components. Click on one to open it. Right click on it to always show it first or to hide it.
2. Signs on the right. They warn you about missing scripts, prefabs and links, among other things. Hold the mouse over a sign to read what it means.

### Make it yours

1. One object. Hold Alt and click on an object to give it its own colour, icon or bar, or a line above it.
2. Everything. Open Tools > SynthDesign > Sector Hierarchy and then the Display tab. Switch every part on or off, choose the row height and the indent, or start with the settings for worlds or avatars.

If you remove Sector, your Hierarchy looks normal again. It never changes your scene and nothing of it is uploaded.

Up to version 1.7 Sector also showed what is connected to what and edited animators. That is its own tool now, called Phase.

## PHASE Animation Editor

To make one toggle in Unity you need animations, an animator layer, a parameter and a menu entry, and all of them are in different windows. Phase does that repetitive part for you and shows you every piece it makes. You can look at and change everything in the same window. It makes normal Unity and VRChat files, so they work without Phase too.

### Your first toggle

1. Open the window. Open your avatar project in Unity. Then open Tools > SynthDesign > Phase Animation Editor in the menu at the top.
2. Choose the object. Select it in the Hierarchy, go to the Set up tab and choose "On and off". You can also drag it into the window.
3. Read what it makes. The list above the button shows every animation, layer, parameter and menu entry before anything is made. Then press "Set it up".
4. Look inside. Click on any part of the finished toggle to see how it works and to change it.
5. Try it. The Test tab runs the menu on a copy of your avatar, so you do not have to upload it first.
6. Save. Ctrl+S saves. Ctrl+Z takes back what you did.

### The five tabs

1. Explore. Pick an object or something from the list. The sentence above the picture tells you what changes it. Click on a box to go there. You cannot change anything by accident here.
2. Set up. Does the wiring for toggles, outfits, sliders and faces. The objects, materials, colours and values are yours.
3. Edit. Changes layers, blend trees, animations, menus and parameters. Drag states to move them, right click on one to make a transition. Animations open as a timeline with your avatar above it.
4. Test. Tries your menu, hand gestures and parameters on a copy. Your avatar stays the way it is.
5. Fix. Lists what cannot work and why, and the objects your animations lost because they were renamed or moved. Phase finds the new places where it can, and you choose the rest.

If you remove Phase, everything you made with it stays and keeps working. New files are in Assets/Animations, in a folder with the name of your avatar.

Ctrl+Z takes a new toggle out of your avatar again, but its animation files stay in that folder. Version 1.0 used the folder Assets/Phase. You can rename it in Unity and everything keeps working. The preview does not move PhysBones and does not run scripts. An animator that several avatars share changes for all of them.
