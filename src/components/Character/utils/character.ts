import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;

                // Clone material so each mesh gets its own color
                if (mesh.material) {
                  mesh.material = (mesh.material as THREE.Material).clone();
                }
                const mat = mesh.material as THREE.MeshStandardMaterial;
                if (!mat || !mat.color) return;

                switch (mesh.name) {
                  // Skin — fair/light Indian skin tone
                  case "Hand":
                  case "Neck":
                  case "Ear001":
                  case "Cube002": // possible head mesh
                  case "Plane007": // possible face mesh
                    mat.color.set("#DDA07A");
                    break;

                  // Shirt — medium grey
                  case "BODYSHIRT":
                    mat.color.set("#909090");
                    break;

                  // Pants — slightly darker grey
                  case "Pant":
                    mat.color.set("#6E6E6E");
                    break;

                  // Shoes — light grey / white
                  case "Shoe":
                    mat.color.set("#D8D8D8");
                    break;

                  // Shoe soles — near white
                  case "Sole":
                    mat.color.set("#EEEEEE");
                    break;

                  // Hair — near black
                  case "hair":
                    mat.color.set("#0a0a0a");
                    break;

                  // Eyebrows — black
                  case "Eyebrow":
                    mat.color.set("#000000");
                    break;

                  // Chair legs — warm brown
                  case "Plane017":
                    mat.color.set("#8B4513");
                    break;

                  // Desk legs — black
                  case "Plane003":
                    mat.color.set("#0a0a0a");
                    break;

                  default:
                    break;
                }
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
