import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'
import GUI from 'lil-gui'

const scene = new THREE.Scene()

const width = innerWidth / 2

const camera = new THREE.PerspectiveCamera(55, width / innerHeight, 0.1, 100)
camera.position.set(7, 6, 10)


THREE.ColorManagement.enabled = true

document.body.style.margin = '0'
document.body.style.display = 'flex'

const renderersRGB = new THREE.WebGLRenderer({ antialias: true })
renderersRGB.setSize(width, innerHeight)
renderersRGB.shadowMap.enabled = true
renderersRGB.outputColorSpace = THREE.SRGBColorSpace
document.body.appendChild(renderersRGB.domElement)

const linearRenderer = new THREE.WebGLRenderer({ antialias: true })
linearRenderer.setSize(width, innerHeight)
linearRenderer.shadowMap.enabled = true
linearRenderer.outputColorSpace = THREE.LinearSRGBColorSpace
document.body.appendChild(linearRenderer.domElement)


renderersRGB.toneMapping = THREE.ReinhardToneMapping
renderersRGB.toneMappingExposure = 5

linearRenderer.toneMapping = THREE.ACESFilmicToneMapping
linearRenderer.toneMappingExposure = 5

const control = new OrbitControls(camera, renderersRGB.domElement)

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ color: 0x450e3e, side: THREE.DoubleSide })
)
ground.rotation.x = -Math.PI / 2
ground.receiveShadow = true
scene.add(ground)

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0x7b2525, roughness: 0.35 })
)
sphere.castShadow = true
sphere.position.set(-3, 1.3, 0)

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshStandardMaterial({ color: 0x4f7249, roughness: 0.5 })
)
cube.castShadow = true
cube.position.set(0, 1.3, 1)

const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.8, 0.3, 120, 16),
    new THREE.MeshStandardMaterial({ color: 0xffef92, roughness: 0.4 })
)
torus.castShadow = true
torus.position.set(3, 1.5, 0)
scene.add(sphere, cube, torus)

const light1 = new THREE.PointLight(0xffffff, 10)
light1.position.set(-2, 4, 2)
const light2 = new THREE.PointLight(0xffffff, 10)
light2.position.set(2, 4, 2)
scene.add(light1, light2)

function hsvToRGB(h, s, v) {
    const c = v * s                                  
    const hp = h / 60                                
    const x = c * (1 - Math.abs((hp % 2) - 1))       
    let r = 0, g = 0, b = 0
    if (hp < 1) { r = c; g = x }                     
    else if (hp < 2) { r = x; g = c }               
    else if (hp < 3) { g = c; b = x }                
    else if (hp < 4) { g = x; b = c }               
    else if (hp < 5) { r = x; b = c }                
    else { r = c; b = x }                            
    const m = v - c                                  
    return { r: r + m, g: g + m, b: b + m }
}

// TODO: 

const gui = new GUI()
const hsv = {
    h: 0,
    s: 0.7,
    v: 0.7
}
function updateSphereColor() {
    const rgb = hsvToRGB(hsv.h, hsv.s, hsv.v)
    sphere.material.color.setRGB(rgb.r, rgb.g, rgb.b)
}

gui.add(hsv, 'h', 0, 360).name('Hue').onChange(updateSphereColor)
gui.add(hsv, 's', 0, 1).name('Saturation').onChange(updateSphereColor)
gui.add(hsv, 'v', 0, 1).name('Value').onChange(updateSphereColor)

function animate() {
    requestAnimationFrame(animate)
    control.update()
    renderersRGB.render(scene, camera)
    linearRenderer.render(scene, camera)

}
animate()

/*
const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 48, 32),
    new THREE.MeshStandardMaterial({ color: '#b25353', roughness: 0.35 })
);
sphere.position.set(-3, 1.3, 0);
sphere.castShadow = true;

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshStandardMaterial({ color: '#4f7249', roughness: 0.5 })
);
cube.position.set(0, 1.3, 1);
cube.castShadow = true;

const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1, 0.3, 128, 16),
    new THREE.MeshStandardMaterial({ color: '#ffef92', roughness: 0.4 })
);
torus.position.set(3, 1.8, 0);
torus.castShadow = true;

scene.add(sphere, cube, torus);

const ambientLight = new THREE.AmbientLight('#FFFFFF', 1.5);

const directionalLight = new THREE.DirectionalLight('#ffffff', 2);
directionalLight.castShadow = true;
directionalLight.position.set(6, 9, 5);

const pointLight = new THREE.PointLight('#ff0000', 7);
pointLight.position.set(-4, 2, 2);

scene.add(directionalLight);
scene.add(ambientLight);
scene.add(pointLight);


const geo = new THREE.SphereGeometry(1, 24, 16);

const flatSphere = new THREE.Mesh(
    geo,
    new THREE.MeshPhongMaterial({color: '#6a87a7',specular: 0xffffff,shininess: 60, flatShading: true})
);
flatSphere.castShadow = true;
flatSphere.position.set(-3, 1, 4);


const lambertSphere = new THREE.Mesh(
    geo,
    new THREE.MeshLambertMaterial({ color: '#6a87a7' })
);
lambertSphere.castShadow = true;
lambertSphere.position.set(0, 1, 4);

const phongSphere = new THREE.Mesh(
    geo,
    new THREE.MeshPhongMaterial({
        color: '#6a87a7',
        specular: 0xffffff,
        shininess: 60
    })
);
phongSphere.castShadow = true;
phongSphere.position.set(3, 1, 4);

scene.add(flatSphere, lambertSphere, phongSphere);

const spot = new THREE.SpotLight('#cadaff', 100)
spot.position.set(-6,8, -4) 
spot.castShadow = true
scene.add(spot) 

const spotHelper = new THREE.CameraHelper(spot.shadow.camera) 
scene.add(spotHelper)

function animate() {
    requestAnimationFrame(animate);
    control.update();
    renderer.render(scene, camera);
}

animate();

*/