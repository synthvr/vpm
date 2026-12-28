# SYNTH tools for VRChat creators

## About AI

no AI in art. but why not make our life a little easier.

Generative AI was used in the completion of these tools. I believe in full transparency and I think we should all practice it, so it stands right here at the top.

These tools do the repetitive work that simply has to get done. They make no art and never change the look of your avatar or world by themselves. No AI runs inside of them, and they leave no trace of themselves in what you export or upload.

You need to know what you are doing. Please learn to do these things by hand before you use any tool that makes them faster, this one or any other. The best practice will always be to pick up the brush yourself.

Because AI was used, I provide these tools for free. They should not be sold.

The world is changing a lot. Let's use that to make our lives easier, not harder, and less hateful.

## Install

1. Add the listing. Open https://synthvr.github.io/vpm/ and press "Add to VCC". If nothing happens, open the Creator Companion, go to Settings, Packages, Add Repository and paste https://synthvr.github.io/vpm/index.json
2. Pick your tools. Press Manage Project on your project and add the ones you want.
3. Open them. In Unity, they are in the menu under Tools > SynthDesign.

## DEAD ANGLE Occlusion Culling

Unity draws everything inside the camera frustum, also what is hidden behind a wall. Occlusion culling skips it, but only with the right static flags, bake values and occlusion areas. Get them wrong and objects vanish in front of players.

Dead Angle works them out from your scene and bakes. Then it renders the scene from places where players can stand, once with culling and once without, and compares the two pictures. If something is missing, it bakes again with a finer smallest hole.

- Sets up: Occluder and occludee flags, Smallest occluder, Smallest hole, Occlusion areas per room
- Checks: Missing objects, Draw calls saved

### How to use it

1. Open the window. Open your world and save it. Then open Tools > SynthDesign > Dead Angle Occlusion Culling in the menu at the top.
2. Set up, bake and check. Press the white button and wait. Big worlds take longer.
3. Read the result. It is written above the buttons, together with the draw calls you save. If it says nothing visible goes missing, you are done.
4. Fix what goes missing. The Bake tab lists it. Click it to see where it is. Search for the object in the Objects tab, set it to "Left alone", so that it is neither occluder nor occludee, and press the white button again.
5. Upload. Save and upload your world as usual. The baked data is part of the scene.

To take it all out again, open the Clean up tab and press "Reset occlusion".

Your floors need colliders, because that is how the tool finds out where players can stand.

## BLACKPOINT Avatar Lighting

Lightmaps only light static geometry. An avatar moves, so it gets its baked light from light probes. Without probes nearby it takes the light of a place far away, which looks wrong or turns it black.

Blackpoint finds the floor players can stand on and reads the interpolated probe at chest height, 1.1 m above it. It compares the brightness with a limit you choose and looks for probes within 4 m. Realtime and mixed lights count too, because they light avatars directly.

- Finds: Spots without probes, Spots that are too dark, Probes inside of walls, Probes that are not baked yet
- Adds: An even probe grid, Only where none are

### How to use it

1. Bake first. Bake your lighting once, the way you always do. Then open Tools > SynthDesign > Blackpoint Avatar Lighting in the menu at the top.
2. Press "Check". The floor in the Scene view gets colours. Green is fine, amber is too dark, red has no light probes nearby.
3. Fill the red places. Press "Place probes". It lays a light probe group as an even grid. Probes you placed yourself stay, only those stuck in a wall are moved out of it.
4. Bake and check again. New probes hold no light until you bake again.
5. Look at the amber places. There are probes, but not enough light. Add a light, or move the slider down if it is meant to be dark.
6. Upload. Save and upload your world as usual.

To take the new probes out again, press Ctrl+Z or delete the object "Light Probes (grid)" and bake again.

Your floors need colliders, because that is how the tool finds out where players can stand.

## SECTOR Hierarchy

An avatar or a world quickly has thousands of objects, and the Hierarchy shows all of them as the same grey cube. Sector draws into the Hierarchy window of Unity itself, so you keep working where you always do.

It never touches your scene. Colours, icons and settings are stored in the ProjectSettings folder, which is never uploaded.

- Shows: Component icons, Parent lines, Coloured bars, Missing scripts and prefabs
- Searches by: Name and component, Tag and layer, Shader, Material

### Find your way

- The bar at the bottom. It shows the path of the selected object. Click on any part of it to go up. "<" and ">" take you back and forward through your selection.
- The star. It keeps the objects you need often. It also lists what you selected before.
- The magnifier. Type a name or a component. With "shader:", "material:", "tag:" or "layer:" in front you find everything that uses it, for example "shader:standard".

### Read a row and make it yours

- Component icons. Move the mouse over an object to see its components. Click on one to open it. Right click on it to always show it first or to hide it.
- Signs on the right. They warn you about missing scripts, missing prefabs and references that point to nothing. Hold the mouse over a sign to read which one.
- One object. Hold Alt and click on an object to give it its own colour, icon or bar, or a line above it.
- Everything. Open Tools > SynthDesign > Sector Hierarchy and then the Display tab. Switch every part on or off, choose the row height and the indent, or start with the settings for worlds or avatars.

If you remove Sector, your Hierarchy looks normal again. It never changes your scene and nothing of it is uploaded.

Up to version 1.7 Sector also showed what is connected to what and edited animators. That is its own tool now, called Phase.

## PHASE Animation Editor

The animation of an avatar is spread over the Animator window, the Animation window, the Inspector and the expression assets of VRChat. Phase reads all of it as one system, shows how it is connected and lets you edit it in one place: layers, state machines, transitions, blend trees, curves, avatar masks, menus and synced parameters.

It works on the animators you already have, no matter how they were made. It saves normal Unity and VRChat assets, so everything works without Phase too.

- Animators: Layers and state machines, Transitions and conditions, State behaviours, Avatar masks
- Blend trees: 1D, 2D simple directional, 2D freeform directional, 2D freeform cartesian, Direct, Nested trees
- Animations: Keys, curves and tangents, Blendshapes, Material properties, Transforms
- VRChat: All playable layers, Expression menus, Synced parameters, Parameter drivers

### What you can edit

- State machines. Every layer opens as a graph. Change conditions, exit time and transition duration, write defaults, layer weight, blending mode and avatar mask. Select several states to change them together.
- Blend trees. All five types, also nested. Drag the motions in the 2D field or type exact positions, thresholds and speeds. Spread the thresholds of a 1D tree evenly with one click.
- Animations. A timeline with keys and curves, and your avatar above it. Set tangents to smooth, linear or constant, copy keys, reverse an animation or change its length.
- Menus. Edit expression menus and submenus, with icons, toggles, buttons, radial and axis puppets.
- Parameters. Set type, default, saved and synced, and see how much of the 256 bits is used. A new name is changed in every animator, menu and parameter driver of the avatar.
- Layers across avatars. Copy a layer from another animator, or save it as a template. Its states, blend trees and parameters come with it.

### What it tells you

- Connections. Select an object, an animation or a parameter and see the whole chain: menu entry, parameter, transition, state, animation and the property it changes. PhysBones, contacts and VRCFury are included.
- Errors. It finds missing parameters, conditions that can never be true, states nothing leads to, empty blend trees, blend trees driven by a Bool or Int, and animations of objects or blendshapes that are gone.
- Preview. The Test tab runs your Base, Additive, Gesture and FX layers on a copy of your avatar. You control it with your own menu, hand gestures and parameters.

### How to start

1. Open the window. Open your avatar project. Then open Tools > SynthDesign > Phase Animation Editor in the menu at the top.
2. Explore. Select an object in the Hierarchy or pick something from the list. The sentence above the picture tells you what changes it. Click on a box to go there.
3. Edit. Press "Edit" to change what you are looking at. In a layer, right click on a state to make a transition. Double click on a state to open its animation or blend tree.
4. Test. Try the change on the copy, before you upload anything.
5. Fix. Look at the errors. When an object was renamed or moved, its animation paths break. Phase finds the new place where it can, and you choose the rest.
6. Set up. For common setups, like an outfit or a radial puppet, this tab does the wiring. It lists every animation, layer, parameter and menu entry before it makes them, and you can open each one afterwards.

If you remove Phase, everything you made with it stays and keeps working. New files are in Assets/Animations, in a folder with the name of your avatar.

The preview does not move PhysBones and does not run scripts. An animator that several avatars share changes for all of them. Ctrl+Z takes a new setup out of your avatar again, but its animation files stay in the folder. Version 1.0 used the folder Assets/Phase. You can rename it in Unity and everything keeps working.
