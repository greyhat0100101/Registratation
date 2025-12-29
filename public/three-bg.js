if (typeof THREE === 'undefined') {
  console.error('Three.js no está cargado. Verifica el script en index.html');
} else {
  try {
    const canvas = document.getElementById('bg');
    if (!canvas) {
      console.error('Canvas con id="bg" no encontrado en el HTML');
    } else {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

      const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      renderer.shadowMap.enabled = true;

      camera.position.z = 30;

      // Luz ambiental
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambientLight);

      // Luz puntual
      const pointLight = new THREE.PointLight(0xffffff, 0.8);
      pointLight.position.set(20, 20, 20);
      pointLight.castShadow = true;
      scene.add(pointLight);

      // Geometría y material
      const geometry = new THREE.TorusGeometry(10, 3, 16, 100);
      const material = new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        wireframe: false,
        metalness: 0.3,
        roughness: 0.4
      });
      const torus = new THREE.Mesh(geometry, material);
      torus.castShadow = true;
      torus.receiveShadow = true;
      scene.add(torus);

      function animate() {
        requestAnimationFrame(animate);
        torus.rotation.x += 0.002;
        torus.rotation.y += 0.003;
        renderer.render(scene, camera);
      }
      animate();

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });
    }
  } catch (error) {
    console.error('Error al inicializar Three.js:', error);
  }
}
