

## Building a realistic rotating 3D Earth in Three.js


Building a realistic rotating 3D Earth in 

[Three.js [ threejs.org ]](https://threejs.org/)

starts with framing the scene so the planet feels like orbital photography rather than a close-up technical demo.


Pulling the camera back to around `z = 5.2` with a wider `OrbitControls` zoom range gives the globe
breathing room, while pairing a transparent WebGL renderer (`alpha: true`) with a deep-navy radial
CSS gradient introduces the requested blue space atmosphere without flattening the silhouette.



The core surface relies on an equirectangular 2:1 projection mapped onto a high-resolution `SphereGeometry`,
ideally sourced from matched packs like 

[Solar System Scope [ solarsystemscope.com ]](https://www.solarsystemscope.com/textures/)

so continents, oceans, and relief align cleanly.  


Assigning `THREE.SRGBColorSpace` to the color map
preserves rich tones under `ACESFilmicToneMapping`, while a normal map (`normalScale`) and
specular/roughness mask separate matte continental terrain from sunlit ocean glint.



Axial tilt is handled by nesting the Earth mesh inside an `earthGroup` rotated by roughly `23.44` degrees before
applying daily spin on `earth.rotation.y`. Keeping the rotation math delta-time driven via `THREE.Clock` ensures
consistent motion across high-refresh displays and makes it straightforward to tune angular velocity without
altering the lighting rig.



Lighting is what separates a convincing planet from a uniformly lit sphere, so the primary `DirectionalLight`
should stay strong and focused to carve out a crisp day-night terminator. 

Low ambient fill prevents shadow crushing,
and a subtle `HemisphereLight` or faint cool `DirectionalLight` from behind can add just enough orbital bounce 
on the backside without turning night into day.



The cloud layer works best as a second sphere concentric with the globe, scaled slightly above radius `1.0` 
so orbital parallax reads naturally from angled views. Increasing the radius from `1.015` toward `1.045` creates
visible separation near the limb, though pushing past `1.10` quickly starts looking like a detached bubble
rather than weather systems.



Transparency and blending on the cloud mesh strongly affect realism across both hemispheres.

Lowering `opacity`
into the `0.35` to `0.55` range thins dense storm decks, and switching to `THREE.AdditiveBlending` with
`depthWrite: false` drops out black backgrounds found in many JPEG cloud maps while avoiding z-fighting
against the surface.



City lights on the night side require hemisphere-aware masking because standard PBR materials do not automatically 
suppress emissive textures in direct sunlight. 

Hooking `material.onBeforeCompile` on `MeshStandardMaterial` lets you
preserve normal mapping, ocean specular response, and tone mapping while injecting a night map (`earth_lights.jpg`)
into `totalEmissiveRadiance`.



Computing the sun direction in Earth's local space each frame keeps the terminator locked to the directional light 
even as the tilted globe spins. By transforming the normalized world sun vector with the inverse of Earth's world
quaternion and evaluating a `smoothstep` dot-product mask in the fragment shader, twilight transitions stay
soft and physically grounded.



Texture management and local serving pitfalls remain common bottlenecks during iteration. Serving files over HTTP 
avoids browser CORS errors that break `TextureLoader` under `file://`, and matching map types—such as swapping `bumpMap` for
`normalMap` when using Solar System Scope packs—prevents unexpected shading artifacts.



Once the base layers, lighting, clouds, camera framing, and night-side shader are in place, further polish comes 
from subtle post-processing and rim effects. A Fresnel atmospheric scattering shell around the outer limb,
subtle starfield depth that respects the blue backdrop, and anisotropic texture filtering will elevate the 
scene from a working prototype to a cinematic centerpiece.




