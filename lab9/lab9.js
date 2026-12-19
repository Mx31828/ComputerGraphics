import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);

camera.position.set(7, 6, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.shadowMap.enabled = true;

renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const control = new OrbitControls(camera, renderer.domElement);

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ color: '#2a242e', side: THREE.DoubleSide })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;

scene.add(ground);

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