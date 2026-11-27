
const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 80, 350);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

document.body.appendChild(renderer.domElement);

// الإضاءة
const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(50, 100, 50);
sunlight.castShadow = true;
scene.add(sunlight);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));

// الأرض
const groundGeometry = new THREE.PlaneGeometry(500, 500);
const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x426b38
});

const ground = new THREE.Mesh(
    groundGeometry,
    groundMaterial
);

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// الجبال
function createMountain(x, z, height, radius) {
    const geometry = new THREE.ConeGeometry(
        radius,
        height,
        6
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0x657786
    });

    const mountain = new THREE.Mesh(
        geometry,
        material
    );

    mountain.position.set(
        x,
        height / 2,
        z
    );

    mountain.castShadow = true;
    mountain.receiveShadow = true;

    scene.add(mountain);
}

createMountain(-70, -100, 70, 45);
createMountain(80, -130, 100, 55);
createMountain(150, -80, 65, 40);
createMountain(-150, -60, 90, 50);

// مباني
function createBuilding(x, z, width, height, depth) {
    const geometry = new THREE.BoxGeometry(
        width,
        height,
        depth
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0x8997a5
    });

    const building = new THREE.Mesh(
        geometry,
        material
    );

    building.position.set(
        x,
        height / 2,
        z
    );

    building.castShadow = true;
    building.receiveShadow = true;

    scene.add(building);
}

createBuilding(20, -35, 15, 25, 15);
createBuilding(-25, -50, 20, 35, 20);
createBuilding(45, -70, 18, 45, 18);

// الدرون
const drone = new THREE.Group();

// جسم الدرون
const bodyGeometry = new THREE.BoxGeometry(2, 0.5, 2);

const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x202a35,
    metalness: 0.7,
    roughness: 0.3
});

const body = new THREE.Mesh(
    bodyGeometry,
    bodyMaterial
);

body.castShadow = true;
drone.add(body);

// أذرع الدرون
const armGeometry = new THREE.BoxGeometry(5, 0.2, 0.3);

const armMaterial = new THREE.MeshStandardMaterial({
    color: 0x111820
});

const arm1 = new THREE.Mesh(
    armGeometry,
    armMaterial
);

const arm2 = new THREE.Mesh(
    armGeometry,
    armMaterial
);

arm1.rotation.y = Math.PI / 4;
arm2.rotation.y = -Math.PI / 4;

drone.add(arm1);
drone.add(arm2);

// المراوح
const propellers = [];

for (let i = 0; i < 4; i++) {
    const propellerGeometry = new THREE.BoxGeometry(
        2,
        0.08,
        0.25
    );

    const propellerMaterial = new THREE.MeshStandardMaterial({
        color: 0x00d9ff
    });

    const propeller = new THREE.Mesh(
        propellerGeometry,
        propellerMaterial
    );

    const positions = [
        [-2, 0.4, -2],
        [2, 0.4, -2],
        [-2, 0.4, 2],
        [2, 0.4, 2]
    ];

    propeller.position.set(
        positions[i][0],
        positions[i][1],
        positions[i][2]
    );

    drone.add(propeller);
    propellers.push(propeller);
}

drone.position.set(0, 5, 10);
scene.add(drone);

// الكاميرا
camera.position.set(0, 8, 18);
camera.lookAt(drone.position);

// التحكم
const keys = {};

window.addEventListener("keydown", function(event) {
    keys[event.code] = true;
});

window.addEventListener("keyup", function(event) {
    keys[event.code] = false;
});

// حركة الدرون
function updateDrone() {
    const speed = 0.25;

    if (keys["KeyW"]) drone.position.z -= speed;
    if (keys["KeyS"]) drone.position.z += speed;
    if (keys["KeyA"]) drone.position.x -= speed;
    if (keys["KeyD"]) drone.position.x += speed;

    if (keys["Space"]) drone.position.y += speed;
    if (keys["ShiftLeft"]) drone.position.y -= speed;

    drone.position.y = Math.max(1, drone.position.y);

    camera.position.x = drone.position.x;
    camera.position.z = drone.position.z + 18;
    camera.position.y = drone.position.y + 5;

    camera.lookAt(drone.position);

    propellers.forEach(function(propeller) {
        propeller.rotation.y += 0.5;
    });
}

// تشغيل اللعبة
function animate() {
    requestAnimationFrame(animate);

    updateDrone();

    renderer.render(scene, camera);
}

animate();

// تغيير حجم الشاشة
window.addEventListener("resize", function() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});
