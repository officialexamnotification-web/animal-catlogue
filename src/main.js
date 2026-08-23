import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { extraModelPaths } from './extra-model-paths.js'
import { cityModelPaths } from './city-model-paths.js'
import { animalsPackModelPaths } from './animals-pack-model-paths.js'
import { fantasyModelPaths } from './fantasy-model-paths.js'

const animals = [
  { id: 'alpaca', name: 'Alpaka', nameEn: 'Alpaca', cat: 'farm', emoji: '🦙', model: '/models/Alpaca.gltf', sound: '/sounds/alpaca.mp3' },
  { id: 'bull', name: 'Baill', nameEn: 'Bull', cat: 'farm', emoji: '🐂', model: '/models/Bull.gltf', sound: '/sounds/cow.wav' },
  { id: 'cow', name: 'Gay', nameEn: 'Cow', cat: 'farm', emoji: '🐄', model: '/models/Cow.gltf', sound: '/sounds/cow.wav' },
  { id: 'donkey', name: 'Gadha', nameEn: 'Donkey', cat: 'farm', emoji: '🫏', model: '/models/Donkey.gltf', sound: '/sounds/donkey.mp3' },
  { id: 'horse', name: 'Ghoda', nameEn: 'Horse', cat: 'farm', emoji: '🐴', model: '/models/Horse.gltf', sound: '/sounds/horse.mp3' },
  { id: 'horse_white', name: 'Safed Ghoda', nameEn: 'White Horse', cat: 'farm', emoji: '🐎', model: '/models/Horse_White.gltf', sound: '/sounds/horse.mp3' },
  { id: 'husky', name: 'Husky', nameEn: 'Husky Dog', cat: 'pets', emoji: '🐕', model: '/models/Husky.gltf', sound: '/sounds/dog.wav' },
  { id: 'shiba', name: 'Shiba Inu', nameEn: 'Shiba Inu', cat: 'pets', emoji: '🐕', model: '/models/ShibaInu.gltf', sound: '/sounds/dog.wav' },
  { id: 'stag', name: 'Stag (Bara Hiran)', nameEn: 'Stag', cat: 'wild', emoji: '🦌', model: '/models/Stag.gltf', sound: '/sounds/deer.mp3' },
  { id: 'wolf', name: 'Bhediya', nameEn: 'Wolf', cat: 'wild', emoji: '🐺', model: '/models/Wolf.gltf', sound: '/sounds/wolf.mp3' },
  { id: 'apatosaurus', name: 'Apatosaurus', nameEn: 'Apatosaurus', cat: 'dinosaur', emoji: '🦕', model: '/models/Apatosaurus.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'parasaurolophus', name: 'Parasaurolophus', nameEn: 'Parasaurolophus', cat: 'dinosaur', emoji: '🦕', model: '/models/Parasaurolophus.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'stegosaurus', name: 'Stegosaurus', nameEn: 'Stegosaurus', cat: 'dinosaur', emoji: '🦕', model: '/models/Stegosaurus.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'trex', name: 'T-Rex', nameEn: 'T-Rex', cat: 'dinosaur', emoji: '🦖', model: '/models/Trex.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'triceratops', name: 'Triceratops', nameEn: 'Triceratops', cat: 'dinosaur', emoji: '🦕', model: '/models/Triceratops.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'velociraptor', name: 'Velociraptor', nameEn: 'Velociraptor', cat: 'dinosaur', emoji: '🦖', model: '/models/Velociraptor.fbx', format: 'fbx', sound: '/sounds/dog.wav' },
  { id: 'frog', name: 'Medak', nameEn: 'Frog', cat: 'enemy', emoji: '🐸', model: '/models/Frog.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'rat', name: 'Chuha', nameEn: 'Rat', cat: 'enemy', emoji: '🐀', model: '/models/Rat.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'snake', name: 'Saamp', nameEn: 'Snake', cat: 'enemy', emoji: '🐍', model: '/models/Snake.fbx', format: 'fbx', sound: '/sounds/fox.mp3' },
  { id: 'snake_angry', name: 'Gussa Saamp', nameEn: 'Angry Snake', cat: 'enemy', emoji: '🐍', model: '/models/Snake_angry.fbx', format: 'fbx', sound: '/sounds/fox.mp3' },
  { id: 'spider', name: 'Makdi', nameEn: 'Spider', cat: 'enemy', emoji: '🕷️', model: '/models/Spider.fbx', format: 'fbx', sound: '/sounds/wolf.mp3' },
  { id: 'wasp', name: 'Bhambra', nameEn: 'Wasp', cat: 'enemy', emoji: '🐝', model: '/models/Wasp.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'dolphin', name: 'Dolphin', nameEn: 'Dolphin', cat: 'water', emoji: '🐬', model: '/models/Dolphin.fbx', format: 'fbx', sound: '/sounds/deer.mp3' },
  { id: 'fish1', name: 'Machhli 1', nameEn: 'Fish 1', cat: 'water', emoji: '🐟', model: '/models/Fish1.fbx', format: 'fbx', sound: '/sounds/fox.mp3' },
  { id: 'fish2', name: 'Machhli 2', nameEn: 'Fish 2', cat: 'water', emoji: '🐟', model: '/models/Fish2.fbx', format: 'fbx', sound: '/sounds/fox.mp3' },
  { id: 'fish3', name: 'Machhli 3', nameEn: 'Fish 3', cat: 'water', emoji: '🐟', model: '/models/Fish3.fbx', format: 'fbx', sound: '/sounds/fox.mp3' },
  { id: 'manta_ray', name: 'Manta Ray', nameEn: 'Manta Ray', cat: 'water', emoji: '🐟', model: '/models/Manta ray.fbx', format: 'fbx', sound: '/sounds/deer.mp3' },
  { id: 'shark_fbx', name: 'Shark', nameEn: 'Shark', cat: 'water', emoji: '🦈', model: '/models/Shark.fbx', format: 'fbx', sound: '/sounds/wolf.mp3' },
  { id: 'whale_fbx', name: 'Whale', nameEn: 'Whale', cat: 'water', emoji: '🐋', model: '/models/Whale.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'cop_car', name: 'Police Car', nameEn: 'Police Car', cat: 'vehicle', emoji: '🚓', model: '/models/Cop.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'normal_car1', name: 'Car 1', nameEn: 'Normal Car 1', cat: 'vehicle', emoji: '🚗', model: '/models/NormalCar1.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'normal_car2', name: 'Car 2', nameEn: 'Normal Car 2', cat: 'vehicle', emoji: '🚗', model: '/models/NormalCar2.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'suv', name: 'SUV', nameEn: 'SUV', cat: 'vehicle', emoji: '🚙', model: '/models/SUV.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'sports_car', name: 'Sports Car', nameEn: 'Sports Car', cat: 'vehicle', emoji: '🏎️', model: '/models/SportsCar.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'sports_car2', name: 'Sports Car 2', nameEn: 'Sports Car 2', cat: 'vehicle', emoji: '🏎️', model: '/models/SportsCar2.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'taxi', name: 'Taxi', nameEn: 'Taxi', cat: 'vehicle', emoji: '🚕', model: '/models/Taxi.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'axe', name: 'Kulhari', nameEn: 'Axe', cat: 'weapon', emoji: '🪓', model: '/models/Axe.gltf', sound: '/sounds/dog.mp3' },
  { id: 'guitar', name: 'Guitar', nameEn: 'Guitar', cat: 'weapon', emoji: '🎸', model: '/models/Guitar.gltf', sound: '/sounds/dog.mp3' },
  { id: 'knife', name: 'Chaku', nameEn: 'Knife', cat: 'weapon', emoji: '🔪', model: '/models/Knife.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pistol', name: 'Pistol', nameEn: 'Pistol', cat: 'weapon', emoji: '🔫', model: '/models/Pistol.gltf', sound: '/sounds/dog.mp3' },
  { id: 'rifle', name: 'Rifle', nameEn: 'Rifle', cat: 'weapon', emoji: '🔫', model: '/models/Rifle.gltf', sound: '/sounds/dog.mp3' },
  { id: 'smg', name: 'SMG', nameEn: 'SMG', cat: 'weapon', emoji: '🔫', model: '/models/SMG.gltf', sound: '/sounds/dog.mp3' },
  { id: 'shotgun', name: 'Shotgun', nameEn: 'Shotgun', cat: 'weapon', emoji: '🔫', model: '/models/Shotgun.gltf', sound: '/sounds/dog.mp3' },
  { id: 'spear', name: 'Bhala', nameEn: 'Spear', cat: 'weapon', emoji: '🔱', model: '/models/Spear.gltf', sound: '/sounds/dog.mp3' },
  { id: 'wooden_bat_barbed', name: 'Barbed Bat', nameEn: 'Barbed Bat', cat: 'weapon', emoji: '🏏', model: '/models/WoodenBat_Barbed.gltf', sound: '/sounds/dog.mp3' },
  { id: 'wooden_bat_saw', name: 'Saw Bat', nameEn: 'Saw Bat', cat: 'weapon', emoji: '🏏', model: '/models/WoodenBat_Saw.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pickup', name: 'Pickup Truck', nameEn: 'Pickup Truck', cat: 'vehicle', emoji: '🚛', model: '/models/Vehicle_Pickup.gltf', sound: '/sounds/horse.mp3' },
  { id: 'pickup_armored', name: 'Armored Pickup', nameEn: 'Armored Pickup', cat: 'vehicle', emoji: '🚛', model: '/models/Vehicle_Pickup_Armored.gltf', sound: '/sounds/horse.mp3' },
  { id: 'vehicle_sports', name: 'Sports Vehicle', nameEn: 'Sports Vehicle', cat: 'vehicle', emoji: '🏎️', model: '/models/Vehicle_Sports.gltf', sound: '/sounds/horse.mp3' },
  { id: 'vehicle_sports_armored', name: 'Armored Sports', nameEn: 'Armored Sports', cat: 'vehicle', emoji: '🏎️', model: '/models/Vehicle_Sports_Armored.gltf', sound: '/sounds/horse.mp3' },
  { id: 'truck', name: 'Truck', nameEn: 'Truck', cat: 'vehicle', emoji: '🚚', model: '/models/Vehicle_Truck.gltf', sound: '/sounds/horse.mp3' },
  { id: 'truck_armored', name: 'Armored Truck', nameEn: 'Armored Truck', cat: 'vehicle', emoji: '🚚', model: '/models/Vehicle_Truck_Armored.gltf', sound: '/sounds/horse.mp3' },
  { id: 'barrel', name: 'Barrel', nameEn: 'Barrel', cat: 'environment', emoji: '🛢️', model: '/models/Barrel.gltf', sound: '/sounds/dog.mp3' },
  { id: 'blood_1', name: 'Blood 1', nameEn: 'Blood 1', cat: 'environment', emoji: '🩸', model: '/models/Blood_1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'blood_2', name: 'Blood 2', nameEn: 'Blood 2', cat: 'environment', emoji: '🩸', model: '/models/Blood_2.gltf', sound: '/sounds/dog.mp3' },
  { id: 'blood_3', name: 'Blood 3', nameEn: 'Blood 3', cat: 'environment', emoji: '🩸', model: '/models/Blood_3.gltf', sound: '/sounds/dog.mp3' },
  { id: 'chest', name: 'Chest', nameEn: 'Chest', cat: 'environment', emoji: '📦', model: '/models/Chest.gltf', sound: '/sounds/dog.mp3' },
  { id: 'chest_special', name: 'Special Chest', nameEn: 'Special Chest', cat: 'environment', emoji: '🎁', model: '/models/Chest_Special.gltf', sound: '/sounds/dog.mp3' },
  { id: 'cinder_block', name: 'Cinder Block', nameEn: 'Cinder Block', cat: 'environment', emoji: '🧱', model: '/models/CinderBlock.gltf', sound: '/sounds/dog.mp3' },
  { id: 'container_green', name: 'Green Container', nameEn: 'Green Container', cat: 'environment', emoji: '📦', model: '/models/Container_Green.gltf', sound: '/sounds/dog.mp3' },
  { id: 'container_red', name: 'Red Container', nameEn: 'Red Container', cat: 'environment', emoji: '📦', model: '/models/Container_Red.gltf', sound: '/sounds/dog.mp3' },
  { id: 'couch', name: 'Couch', nameEn: 'Couch', cat: 'environment', emoji: '🛋️', model: '/models/Couch.gltf', sound: '/sounds/dog.mp3' },
  { id: 'fire_hydrant', name: 'Fire Hydrant', nameEn: 'Fire Hydrant', cat: 'environment', emoji: '🚒', model: '/models/FireHydrant.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pallet', name: 'Pallet', nameEn: 'Pallet', cat: 'environment', emoji: '📦', model: '/models/Pallet.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pallet_broken', name: 'Broken Pallet', nameEn: 'Broken Pallet', cat: 'environment', emoji: '📦', model: '/models/Pallet_Broken.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pipes', name: 'Pipes', nameEn: 'Pipes', cat: 'environment', emoji: '🔧', model: '/models/Pipes.gltf', sound: '/sounds/dog.mp3' },
  { id: 'plastic_barrier', name: 'Plastic Barrier', nameEn: 'Plastic Barrier', cat: 'environment', emoji: '🚧', model: '/models/PlasticBarrier.gltf', sound: '/sounds/dog.mp3' },
  { id: 'street_lights', name: 'Street Lights', nameEn: 'Street Lights', cat: 'environment', emoji: '💡', model: '/models/StreetLights.gltf', sound: '/sounds/dog.mp3' },
  { id: 'street_4way', name: '4-Way Street', nameEn: '4-Way Street', cat: 'environment', emoji: '🛣️', model: '/models/Street_4Way.gltf', sound: '/sounds/dog.mp3' },
  { id: 'street_straight', name: 'Straight Street', nameEn: 'Straight Street', cat: 'environment', emoji: '🛣️', model: '/models/Street_Straight.gltf', sound: '/sounds/dog.mp3' },
  { id: 'street_crack1', name: 'Cracked Street 1', nameEn: 'Cracked Street 1', cat: 'environment', emoji: '🛣️', model: '/models/Street_Straight_Crack1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'street_crack2', name: 'Cracked Street 2', nameEn: 'Cracked Street 2', cat: 'environment', emoji: '🛣️', model: '/models/Street_Straight_Crack2.gltf', sound: '/sounds/dog.mp3' },
  { id: 'street_t', name: 'T-Street', nameEn: 'T-Street', cat: 'environment', emoji: '🛣️', model: '/models/Street_T.gltf', sound: '/sounds/dog.mp3' },
  { id: 'street_turn', name: 'Street Turn', nameEn: 'Street Turn', cat: 'environment', emoji: '🛣️', model: '/models/Street_Turn.gltf', sound: '/sounds/dog.mp3' },
  { id: 'town_sign', name: 'Town Sign', nameEn: 'Town Sign', cat: 'environment', emoji: '🪧', model: '/models/TownSign.gltf', sound: '/sounds/dog.mp3' },
  { id: 'traffic_barrier1', name: 'Traffic Barrier 1', nameEn: 'Traffic Barrier 1', cat: 'environment', emoji: '🚧', model: '/models/TrafficBarrier_1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'traffic_barrier2', name: 'Traffic Barrier 2', nameEn: 'Traffic Barrier 2', cat: 'environment', emoji: '🚧', model: '/models/TrafficBarrier_2.gltf', sound: '/sounds/dog.mp3' },
  { id: 'traffic_cone1', name: 'Traffic Cone 1', nameEn: 'Traffic Cone 1', cat: 'environment', emoji: '🔺', model: '/models/TrafficCone_1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'traffic_cone2', name: 'Traffic Cone 2', nameEn: 'Traffic Cone 2', cat: 'environment', emoji: '🔺', model: '/models/TrafficCone_2.gltf', sound: '/sounds/dog.mp3' },
  { id: 'traffic_light1', name: 'Traffic Light 1', nameEn: 'Traffic Light 1', cat: 'environment', emoji: '🚦', model: '/models/TrafficLight_1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'traffic_light2', name: 'Traffic Light 2', nameEn: 'Traffic Light 2', cat: 'environment', emoji: '🚦', model: '/models/TrafficLight_2.gltf', sound: '/sounds/dog.mp3' },
  { id: 'trash_bag1', name: 'Trash Bag 1', nameEn: 'Trash Bag 1', cat: 'environment', emoji: '🗑️', model: '/models/TrashBag_1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'trash_bag2', name: 'Trash Bag 2', nameEn: 'Trash Bag 2', cat: 'environment', emoji: '🗑️', model: '/models/TrashBag_2.gltf', sound: '/sounds/dog.mp3' },
  { id: 'water_tower', name: 'Water Tower', nameEn: 'Water Tower', cat: 'environment', emoji: '🗼', model: '/models/WaterTower.gltf', sound: '/sounds/dog.mp3' },
  { id: 'wheel', name: 'Wheel', nameEn: 'Wheel', cat: 'environment', emoji: '⚙️', model: '/models/Wheel.gltf', sound: '/sounds/dog.mp3' },
  { id: 'wheels_stack', name: 'Wheels Stack', nameEn: 'Wheels Stack', cat: 'environment', emoji: '⚙️', model: '/models/Wheels_Stack.gltf', sound: '/sounds/dog.mp3' },
  { id: 'german_shepherd_char', name: 'German Shepherd', nameEn: 'German Shepherd', cat: 'character', emoji: '🐕', model: '/models/Characters_GermanShepherd.gltf', sound: '/sounds/dog.wav' },
  { id: 'lis', name: 'Lis', nameEn: 'Lis', cat: 'character', emoji: '👤', model: '/models/Characters_Lis.gltf', sound: '/sounds/horse.mp3' },
  { id: 'lis_weapon', name: 'Lis with Weapon', nameEn: 'Lis Weapon', cat: 'character', emoji: '👤', model: '/models/Characters_Lis_SingleWeapon.gltf', sound: '/sounds/horse.mp3' },
  { id: 'matt', name: 'Matt', nameEn: 'Matt', cat: 'character', emoji: '👤', model: '/models/Characters_Matt.gltf', sound: '/sounds/horse.mp3' },
  { id: 'matt_weapon', name: 'Matt with Weapon', nameEn: 'Matt Weapon', cat: 'character', emoji: '👤', model: '/models/Characters_Matt_SingleWeapon.gltf', sound: '/sounds/horse.mp3' },
  { id: 'pug_char', name: 'Pug', nameEn: 'Pug', cat: 'character', emoji: '🐕', model: '/models/Characters_Pug.gltf', sound: '/sounds/dog.wav' },
  { id: 'sam', name: 'Sam', nameEn: 'Sam', cat: 'character', emoji: '👤', model: '/models/Characters_Sam.gltf', sound: '/sounds/horse.mp3' },
  { id: 'sam_weapon', name: 'Sam with Weapon', nameEn: 'Sam Weapon', cat: 'character', emoji: '👤', model: '/models/Characters_Sam_SingleWeapon.gltf', sound: '/sounds/horse.mp3' },
  { id: 'shaun', name: 'Shaun', nameEn: 'Shaun', cat: 'character', emoji: '👤', model: '/models/Characters_Shaun.gltf', sound: '/sounds/horse.mp3' },
  { id: 'shaun_weapon', name: 'Shaun with Weapon', nameEn: 'Shaun Weapon', cat: 'character', emoji: '👤', model: '/models/Characters_Shaun_SingleWeapon.gltf', sound: '/sounds/horse.mp3' },
  { id: 'zombie_arm', name: 'Zombie Arm', nameEn: 'Zombie Arm', cat: 'character', emoji: '🧟', model: '/models/Zombie_Arm.gltf', sound: '/sounds/wolf.mp3' },
  { id: 'zombie_basic', name: 'Zombie Basic', nameEn: 'Zombie Basic', cat: 'character', emoji: '🧟', model: '/models/Zombie_Basic.gltf', sound: '/sounds/wolf.mp3' },
  { id: 'zombie_chubby', name: 'Zombie Chubby', nameEn: 'Zombie Chubby', cat: 'character', emoji: '🧟', model: '/models/Zombie_Chubby.gltf', sound: '/sounds/wolf.mp3' },
  { id: 'zombie_ribcage', name: 'Zombie Ribcage', nameEn: 'Zombie Ribcage', cat: 'character', emoji: '🧟', model: '/models/Zombie_Ribcage.gltf', sound: '/sounds/wolf.mp3' },
  { id: 'boat', name: 'Nauka', nameEn: 'Boat', cat: 'water', emoji: '🚤', model: '/models/Boat.fbx', format: 'fbx', sound: '/sounds/whale.mp3' },
  { id: 'boat_sail', name: 'Sail Boat', nameEn: 'Boat with Sail', cat: 'water', emoji: '⛵', model: '/models/BoatWSail.fbx', format: 'fbx', sound: '/sounds/whale.mp3' },
  { id: 'cruise_ship', name: 'Cruise Ship', nameEn: 'Cruise Ship', cat: 'water', emoji: '🛳️', model: '/models/CruiseShip.fbx', format: 'fbx', sound: '/sounds/whale.mp3' },
  { id: 'lifeboat', name: 'Lifeboat', nameEn: 'Lifeboat', cat: 'water', emoji: '🚣', model: '/models/Lifeboat.fbx', format: 'fbx', sound: '/sounds/whale.mp3' },
  { id: 'sail_ship', name: 'Sail Ship', nameEn: 'Sail Ship', cat: 'water', emoji: '⛵', model: '/models/Sail ship.fbx', format: 'fbx', sound: '/sounds/whale.mp3' },
  { id: 'viking_boat', name: 'Viking Boat', nameEn: 'Viking Boat', cat: 'water', emoji: '⛵', model: '/models/Viking boat.fbx', format: 'fbx', sound: '/sounds/whale.mp3' },
  { id: 'burger', name: 'Burger', nameEn: 'Burger', cat: 'food', emoji: '🍔', model: '/models/Burger.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'cake', name: 'Cake', nameEn: 'Cake', cat: 'food', emoji: '🎂', model: '/models/Cake.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'cookie', name: 'Cookie', nameEn: 'Cookie', cat: 'food', emoji: '🍪', model: '/models/Cookie.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'cupcake', name: 'Cupcake', nameEn: 'Cupcake', cat: 'food', emoji: '🧁', model: '/models/Cupcake.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'cupcake_cherry', name: 'Cherry Cupcake', nameEn: 'Cherry Cupcake', cat: 'food', emoji: '🧁', model: '/models/CupcakeCherry.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'cupcake_cherry2', name: 'Cherry Cupcake 2', nameEn: 'Cherry Cupcake 2', cat: 'food', emoji: '🧁', model: '/models/CupcakeCherry2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'donut', name: 'Donut', nameEn: 'Donut', cat: 'food', emoji: '🍩', model: '/models/Donut.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'donut2', name: 'Donut 2', nameEn: 'Donut 2', cat: 'food', emoji: '🍩', model: '/models/Donut2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'hotdog', name: 'Hotdog', nameEn: 'Hotdog', cat: 'food', emoji: '🌭', model: '/models/Hotdog.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'icecream', name: 'Ice Cream', nameEn: 'Ice Cream', cat: 'food', emoji: '🍦', model: '/models/Icecream.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'icecream2', name: 'Ice Cream 2', nameEn: 'Ice Cream 2', cat: 'food', emoji: '🍦', model: '/models/Icecream2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'icecream3', name: 'Ice Cream 3', nameEn: 'Ice Cream 3', cat: 'food', emoji: '🍦', model: '/models/Icecream3.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'milkshake', name: 'Milkshake', nameEn: 'Milkshake', cat: 'food', emoji: '🥤', model: '/models/Milkshake.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'pizza', name: 'Pizza', nameEn: 'Pizza', cat: 'food', emoji: '🍕', model: '/models/Pizza.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'soda', name: 'Soda', nameEn: 'Soda', cat: 'food', emoji: '🥤', model: '/models/Soda.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'soda_can', name: 'Soda Can', nameEn: 'Soda Can', cat: 'food', emoji: '🥤', model: '/models/SodaCan.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'brick_plain', name: 'Brick Wall', nameEn: 'Brick Wall', cat: 'building', emoji: '🧱', model: '/models/Brick_Plain_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'brick_window', name: 'Brick Window', nameEn: 'Brick Window', cat: 'building', emoji: '🏠', model: '/models/Brick_Window_Square_Single.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'door_metal', name: 'Metal Door', nameEn: 'Metal Door', cat: 'building', emoji: '🚪', model: '/models/DoorFrame_Metal_Single.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'door_wooden', name: 'Wooden Door', nameEn: 'Wooden Door', cat: 'building', emoji: '🚪', model: '/models/DoorFrame_Wooden.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'building_small', name: 'Small Building', nameEn: 'Small Building', cat: 'building', emoji: '🏢', model: '/models/Building_Small_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'building_medium', name: 'Medium Building', nameEn: 'Medium Building', cat: 'building', emoji: '🏢', model: '/models/Building_Medium_2_001.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'building_large', name: 'Large Building', nameEn: 'Large Building', cat: 'building', emoji: '🏢', model: '/models/Building_Large_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'floor_2x2', name: 'Floor Tile', nameEn: 'Floor Tile', cat: 'building', emoji: '⬜', model: '/models/Floor_2x2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'metal_column', name: 'Metal Column', nameEn: 'Metal Column', cat: 'building', emoji: '🏛️', model: '/models/Metal_Column_Center.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'brick_column', name: 'Brick Column', nameEn: 'Brick Column', cat: 'building', emoji: '🏛️', model: '/models/Brick_Column_RedBricks.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'ac_unit', name: 'AC Unit', nameEn: 'AC Unit', cat: 'building', emoji: '❄️', model: '/models/Prop_ACUnit.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'bollard', name: 'Bollard', nameEn: 'Bollard', cat: 'building', emoji: '🚧', model: '/models/Prop_Bollard.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'decal_stop', name: 'Stop Sign', nameEn: 'Stop Sign', cat: 'building', emoji: '🛑', model: '/models/Decal_Stop.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'decal_crosswalk', name: 'Crosswalk', nameEn: 'Crosswalk', cat: 'building', emoji: '🚶', model: '/models/Decal_Crosswalk.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'entrance_concrete', name: 'Entrance', nameEn: 'Entrance', cat: 'building', emoji: '🚪', model: '/models/Entrance_Concrete_2x2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'metal_window', name: 'Metal Window', nameEn: 'Metal Window', cat: 'building', emoji: '🪟', model: '/models/Metal_Window.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'metal_wall', name: 'Metal Wall', nameEn: 'Metal Wall', cat: 'building', emoji: '🏢', model: '/models/Metal_Plain_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'cornice_brick', name: 'Brick Cornice', nameEn: 'Brick Cornice', cat: 'building', emoji: '🏛️', model: '/models/Cornice_Brick_Center.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'decal_arrow', name: 'Arrow Decal', nameEn: 'Arrow Decal', cat: 'building', emoji: '➡️', model: '/models/Decal_ArrowStraight.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'door_1', name: 'Door 1', nameEn: 'Door 1', cat: 'building', emoji: '🚪', model: '/models/Door_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'floor_4x4', name: 'Large Floor', nameEn: 'Large Floor', cat: 'building', emoji: '⬜', model: '/models/Floor_4x4.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'brick_90angle_l', name: 'Brick 90° L', nameEn: 'Brick 90° L', cat: 'building', emoji: '🧱', model: '/models/Brick_90Angle_L.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'brick_90angle_r', name: 'Brick 90° R', nameEn: 'Brick 90° R', cat: 'building', emoji: '🧱', model: '/models/Brick_90Angle_R.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'brick_bottomtrim', name: 'Brick Bottom Trim', nameEn: 'Brick Bottom Trim', cat: 'building', emoji: '🧱', model: '/models/Brick_BottomTrim.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'brick_plain_3', name: 'Brick Plain 3', nameEn: 'Brick Plain 3', cat: 'building', emoji: '🧱', model: '/models/Brick_Plain_3.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'brick_toptrim', name: 'Brick Top Trim', nameEn: 'Brick Top Trim', cat: 'building', emoji: '🧱', model: '/models/Brick_TopTrim.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'metal_plain_3', name: 'Metal Plain 3', nameEn: 'Metal Plain 3', cat: 'building', emoji: '🏢', model: '/models/Metal_Plain_3.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'prop_acunit', name: 'AC Unit', nameEn: 'AC Unit', cat: 'building', emoji: '❄️', model: '/models/Prop_ACUnit.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'prop_bollard', name: 'Bollard', nameEn: 'Bollard', cat: 'building', emoji: '🚧', model: '/models/Prop_Bollard.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'pirate_anne', name: 'Anne', nameEn: 'Anne', cat: 'character', emoji: '👩‍✈️', model: '/models/Characters_Anne.gltf', sound: '/sounds/horse.mp3' },
  { id: 'pirate_captain', name: 'Captain Barbarossa', nameEn: 'Captain Barbarossa', cat: 'character', emoji: '🏴‍☠️', model: '/models/Characters_Captain_Barbarossa.gltf', sound: '/sounds/horse.mp3' },
  { id: 'pirate_henry', name: 'Henry', nameEn: 'Henry', cat: 'character', emoji: '👨‍✈️', model: '/models/Characters_Henry.gltf', sound: '/sounds/horse.mp3' },
  { id: 'pirate_mako', name: 'Mako', nameEn: 'Mako', cat: 'character', emoji: '🦈', model: '/models/Characters_Mako.gltf', sound: '/sounds/horse.mp3' },
  { id: 'pirate_skeleton', name: 'Skeleton', nameEn: 'Skeleton', cat: 'character', emoji: '💀', model: '/models/Characters_Skeleton.gltf', sound: '/sounds/wolf.mp3' },
  { id: 'pirate_tentacle', name: 'Tentacle', nameEn: 'Tentacle', cat: 'character', emoji: '🐙', model: '/models/Characters_Tentacle.gltf', sound: '/sounds/wolf.mp3' },
  { id: 'pirate_cliff', name: 'Cliff', nameEn: 'Cliff', cat: 'environment', emoji: '🏔️', model: '/models/Environment_Cliff1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_dock', name: 'Dock', nameEn: 'Dock', cat: 'environment', emoji: '⚓', model: '/models/Environment_Dock.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_house', name: 'Pirate House', nameEn: 'Pirate House', cat: 'environment', emoji: '🏠', model: '/models/Environment_House1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_palm', name: 'Palm Tree', nameEn: 'Palm Tree', cat: 'environment', emoji: '🌴', model: '/models/Environment_PalmTree_1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_rock', name: 'Rock', nameEn: 'Rock', cat: 'environment', emoji: '🪨', model: '/models/Environment_Rock_1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_anchor', name: 'Anchor', nameEn: 'Anchor', cat: 'environment', emoji: '⚓', model: '/models/Prop_Anchor.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_barrel', name: 'Barrel', nameEn: 'Barrel', cat: 'environment', emoji: '🛢️', model: '/models/Prop_Barrel.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_bomb', name: 'Bomb', nameEn: 'Bomb', cat: 'environment', emoji: '💣', model: '/models/Prop_Bomb.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_cannon', name: 'Cannon', nameEn: 'Cannon', cat: 'environment', emoji: '💥', model: '/models/Prop_Cannon.gltf', sound: '/sounds/horse.mp3' },
  { id: 'pirate_chest', name: 'Treasure Chest', nameEn: 'Treasure Chest', cat: 'environment', emoji: '📦', model: '/models/Prop_Chest_Closed.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_goldchest', name: 'Gold Chest', nameEn: 'Gold Chest', cat: 'environment', emoji: '📦', model: '/models/Prop_Chest_Gold.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_coins', name: 'Coins', nameEn: 'Coins', cat: 'environment', emoji: '🪙', model: '/models/Prop_Coins.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_skull', name: 'Skull', nameEn: 'Skull', cat: 'environment', emoji: '💀', model: '/models/Prop_Skull.gltf', sound: '/sounds/wolf.mp3' },
  { id: 'pirate_ship_small', name: 'Pirate Ship', nameEn: 'Pirate Ship', cat: 'vehicle', emoji: '🏴‍☠️', model: '/models/Ship_Small.gltf', sound: '/sounds/whale.mp3' },
  { id: 'pirate_ship_large', name: 'Large Ship', nameEn: 'Large Ship', cat: 'vehicle', emoji: '🏴‍☠️', model: '/models/Ship_Large.gltf', sound: '/sounds/whale.mp3' },
  { id: 'pirate_axe', name: 'Pirate Axe', nameEn: 'Pirate Axe', cat: 'weapon', emoji: '🪓', model: '/models/Weapon_Axe.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_cutlass', name: 'Cutlass', nameEn: 'Cutlass', cat: 'weapon', emoji: '⚔️', model: '/models/Weapon_Cutlass.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_dagger', name: 'Dagger', nameEn: 'Dagger', cat: 'weapon', emoji: '🗡️', model: '/models/Weapon_Dagger.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_sword', name: 'Pirate Sword', nameEn: 'Pirate Sword', cat: 'weapon', emoji: '⚔️', model: '/models/Weapon_Sword_1.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_pistol', name: 'Pirate Pistol', nameEn: 'Pirate Pistol', cat: 'weapon', emoji: '🔫', model: '/models/Weapon_Pistol.gltf', sound: '/sounds/dog.mp3' },
  { id: 'pirate_rifle', name: 'Pirate Rifle', nameEn: 'Pirate Rifle', cat: 'weapon', emoji: '🔫', model: '/models/Weapon_Rifle.gltf', sound: '/sounds/dog.mp3' },
  { id: 'tank', name: 'Tank', nameEn: 'Tank', cat: 'vehicle', emoji: '🛡️', model: '/models/Tank.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'tank2', name: 'Tank 2', nameEn: 'Tank 2', cat: 'vehicle', emoji: '🛡️', model: '/models/Tank2.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'tank3', name: 'Tank 3', nameEn: 'Tank 3', cat: 'vehicle', emoji: '🛡️', model: '/models/Tank3.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'tank4', name: 'Tank 4', nameEn: 'Tank 4', cat: 'vehicle', emoji: '🛡️', model: '/models/Tank4.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'bed_king', name: 'King Bed', nameEn: 'King Bed', cat: 'interior', emoji: '🛏️', model: '/models/Bed_King.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'bed_single', name: 'Single Bed', nameEn: 'Single Bed', cat: 'interior', emoji: '🛏️', model: '/models/Bed_Single.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'couch_large', name: 'Large Couch', nameEn: 'Large Couch', cat: 'interior', emoji: '🛋️', model: '/models/Couch_Large1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'couch_medium', name: 'Medium Couch', nameEn: 'Medium Couch', cat: 'interior', emoji: '🛋️', model: '/models/Couch_Medium1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'chair_1', name: 'Chair', nameEn: 'Chair', cat: 'interior', emoji: '🪑', model: '/models/Chair_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'chair_2', name: 'Chair 2', nameEn: 'Chair 2', cat: 'interior', emoji: '🪑', model: '/models/Chair_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'bookshelf', name: 'Bookshelf', nameEn: 'Bookshelf', cat: 'interior', emoji: '📚', model: '/models/Bookshelf.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'kitchen_cabinet', name: 'Kitchen Cabinet', nameEn: 'Kitchen Cabinet', cat: 'interior', emoji: '🗄️', model: '/models/Kitchen_Cabinet1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'kitchen_fridge', name: 'Fridge', nameEn: 'Fridge', cat: 'interior', emoji: '🧊', model: '/models/Kitchen_Fridge.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'kitchen_oven', name: 'Oven', nameEn: 'Oven', cat: 'interior', emoji: '🍳', model: '/models/Kitchen_Oven.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'kitchen_sink', name: 'Kitchen Sink', nameEn: 'Kitchen Sink', cat: 'interior', emoji: '🚰', model: '/models/Kitchen_Sink.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'bathroom_bathtub', name: 'Bathtub', nameEn: 'Bathtub', cat: 'interior', emoji: '🛁', model: '/models/Bathroom_Bathtub.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'bathroom_toilet', name: 'Toilet', nameEn: 'Toilet', cat: 'interior', emoji: '🚽', model: '/models/Bathroom_Toilet.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'bathroom_sink', name: 'Bathroom Sink', nameEn: 'Bathroom Sink', cat: 'interior', emoji: '🚰', model: '/models/Bathroom_Sink.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'nightstand', name: 'Nightstand', nameEn: 'Nightstand', cat: 'interior', emoji: '🗄️', model: '/models/NightStand_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'drawer', name: 'Drawer', nameEn: 'Drawer', cat: 'interior', emoji: '🗄️', model: '/models/Drawer_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'houseplant', name: 'Houseplant', nameEn: 'Houseplant', cat: 'interior', emoji: '🪴', model: '/models/Houseplant_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'carpet', name: 'Carpet', nameEn: 'Carpet', cat: 'interior', emoji: '🟫', model: '/models/Carpet_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fireplace', name: 'Fireplace', nameEn: 'Fireplace', cat: 'interior', emoji: '🔥', model: '/models/Fireplace.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'light_ceiling', name: 'Ceiling Light', nameEn: 'Ceiling Light', cat: 'interior', emoji: '💡', model: '/models/Light_Ceiling1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'light_floor', name: 'Floor Light', nameEn: 'Floor Light', cat: 'interior', emoji: '💡', model: '/models/Light_Floor1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'light_chandelier', name: 'Chandelier', nameEn: 'Chandelier', cat: 'interior', emoji: '✨', model: '/models/Light_Chandelier.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_bed_double', name: 'Double Bed', nameEn: 'Double Bed', cat: 'interior', emoji: '🛏️', model: '/models/BedDouble.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_bed_twin', name: 'Twin Bed', nameEn: 'Twin Bed', cat: 'interior', emoji: '🛏️', model: '/models/BedTwin.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_bookcase', name: 'Bookcase', nameEn: 'Bookcase', cat: 'interior', emoji: '📚', model: '/models/Bookcase.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_bookcase_books', name: 'Bookcase with Books', nameEn: 'Bookcase with Books', cat: 'interior', emoji: '📚', model: '/models/Bookcase_Books.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_chair', name: 'Chair', nameEn: 'Chair', cat: 'interior', emoji: '🪑', model: '/models/Chair.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_closet', name: 'Closet', nameEn: 'Closet', cat: 'interior', emoji: '🚪', model: '/models/Closet.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_desk', name: 'Desk', nameEn: 'Desk', cat: 'interior', emoji: '🪑', model: '/models/Desk.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_nightstand', name: 'Nightstand', nameEn: 'Nightstand', cat: 'interior', emoji: '🗄️', model: '/models/NightStand.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_office_chair', name: 'Office Chair', nameEn: 'Office Chair', cat: 'interior', emoji: '🪑', model: '/models/OfficeChair.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_short_closet', name: 'Short Closet', nameEn: 'Short Closet', cat: 'interior', emoji: '🚪', model: '/models/ShortCloset.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_sofa', name: 'Sofa', nameEn: 'Sofa', cat: 'interior', emoji: '🛋️', model: '/models/Sofa.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_sofa2', name: 'Sofa 2', nameEn: 'Sofa 2', cat: 'interior', emoji: '🛋️', model: '/models/Sofa2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_sofa3', name: 'Sofa 3', nameEn: 'Sofa 3', cat: 'interior', emoji: '🛋️', model: '/models/Sofa3.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_stool', name: 'Stool', nameEn: 'Stool', cat: 'interior', emoji: '🪑', model: '/models/Stool.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_table', name: 'Table', nameEn: 'Table', cat: 'interior', emoji: '🪑', model: '/models/Table.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'furniture_table2', name: 'Table 2', nameEn: 'Table 2', cat: 'interior', emoji: '🪑', model: '/models/Table2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'train_cargo_front', name: 'Cargo Train Front', nameEn: 'Cargo Train Front', cat: 'vehicle', emoji: '🚂', model: '/models/CargoTrain_Front.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'train_cargo_wagon', name: 'Cargo Wagon', nameEn: 'Cargo Wagon', cat: 'vehicle', emoji: '🚃', model: '/models/CargoTrain_Wagon.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'train_highspeed_front', name: 'High Speed Train', nameEn: 'High Speed Train', cat: 'vehicle', emoji: '🚄', model: '/models/HighSpeed_Front.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'train_locomotive', name: 'Locomotive', nameEn: 'Locomotive', cat: 'vehicle', emoji: '🚂', model: '/models/Locomotive_Front.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'train_passenger', name: 'Passenger Wagon', nameEn: 'Passenger Wagon', cat: 'vehicle', emoji: '🚃', model: '/models/Locomotive_PassengerWagon.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'railway_straight', name: 'Railway Track', nameEn: 'Railway Track', cat: 'environment', emoji: '🛤️', model: '/models/RailwayTrack_Straight.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'railway_curve', name: 'Railway Curve', nameEn: 'Railway Curve', cat: 'environment', emoji: '🛤️', model: '/models/RailwayTrack_Curve.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'gun_p90', name: 'P90', nameEn: 'P90', cat: 'weapon', emoji: '🔫', model: '/models/P90.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'gun_pistol', name: 'Pistol', nameEn: 'Pistol', cat: 'weapon', emoji: '🔫', model: '/models/Pistol.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'gun_revolver', name: 'Revolver', nameEn: 'Revolver', cat: 'weapon', emoji: '🔫', model: '/models/Revolver.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'gun_rifle', name: 'Rifle', nameEn: 'Rifle', cat: 'weapon', emoji: '🔫', model: '/models/Rifle.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'gun_shotgun', name: 'Shotgun', nameEn: 'Shotgun', cat: 'weapon', emoji: '🔫', model: '/models/Shotgun.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'gun_sniper', name: 'Sniper Rifle', nameEn: 'Sniper Rifle', cat: 'weapon', emoji: '🎯', model: '/models/SniperRifle.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_character', name: 'Knight', nameEn: 'Knight', cat: 'character', emoji: '⚔️', model: '/models/KnightCharacter.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'man_casual', name: 'Man Casual', nameEn: 'Man Casual', cat: 'character', emoji: '👨', model: '/models/Male_Casual.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'man_longsleeve', name: 'Man Long Sleeve', nameEn: 'Man Long Sleeve', cat: 'character', emoji: '👨', model: '/models/Male_LongSleeve.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'man_shirt', name: 'Man Shirt', nameEn: 'Man Shirt', cat: 'character', emoji: '👨', model: '/models/Male_Shirt.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'man_suit', name: 'Man Suit', nameEn: 'Man Suit', cat: 'character', emoji: '👔', model: '/models/Male_Suit.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'man_smooth_casual', name: 'Smooth Man Casual', nameEn: 'Smooth Man Casual', cat: 'character', emoji: '👨', model: '/models/Smooth_Male_Casual.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'man_smooth_longsleeve', name: 'Smooth Man Long Sleeve', nameEn: 'Smooth Man Long Sleeve', cat: 'character', emoji: '👨', model: '/models/Smooth_Male_LongSleeve.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'man_smooth_shirt', name: 'Smooth Man Shirt', nameEn: 'Smooth Man Shirt', cat: 'character', emoji: '👨', model: '/models/Smooth_Male_Shirt.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'man_smooth_suit', name: 'Smooth Man Suit', nameEn: 'Smooth Man Suit', cat: 'character', emoji: '👔', model: '/models/Smooth_Male_Suit.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'woman_alternative', name: 'Woman Alternative', nameEn: 'Woman Alternative', cat: 'character', emoji: '👩', model: '/models/Female_Alternative.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'woman_casual', name: 'Woman Casual', nameEn: 'Woman Casual', cat: 'character', emoji: '👩', model: '/models/Female_Casual.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'woman_dress', name: 'Woman Dress', nameEn: 'Woman Dress', cat: 'character', emoji: '👗', model: '/models/Female_Dress.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'woman_tanktop', name: 'Woman Tank Top', nameEn: 'Woman Tank Top', cat: 'character', emoji: '👕', model: '/models/Female_TankTop.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'woman_smooth_alternative', name: 'Smooth Woman Alternative', nameEn: 'Smooth Woman Alternative', cat: 'character', emoji: '👩', model: '/models/Smooth_Female_Alternative.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'woman_smooth_casual', name: 'Smooth Woman Casual', nameEn: 'Smooth Woman Casual', cat: 'character', emoji: '👩', model: '/models/Smooth_Female_Casual.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'woman_smooth_dress', name: 'Smooth Woman Dress', nameEn: 'Smooth Woman Dress', cat: 'character', emoji: '👗', model: '/models/Smooth_Female_Dress.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'woman_smooth_tanktop', name: 'Smooth Woman Tank Top', nameEn: 'Smooth Woman Tank Top', cat: 'character', emoji: '👕', model: '/models/Smooth_Female_TankTop.fbx', format: 'fbx', sound: '/sounds/horse.mp3' },
  { id: 'cute_anglerfish', name: 'Anglerfish', nameEn: 'Anglerfish', cat: 'water', emoji: '🐟', model: '/models/Anglerfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_armoredcatfish', name: 'Armored Catfish', nameEn: 'Armored Catfish', cat: 'water', emoji: '🐟', model: '/models/ArmoredCatfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_betta', name: 'Betta Fish', nameEn: 'Betta Fish', cat: 'water', emoji: '🐟', model: '/models/Betta.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_blacklionfish', name: 'Black Lionfish', nameEn: 'Black Lionfish', cat: 'water', emoji: '🐟', model: '/models/BlackLionFish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_blobfish', name: 'Blobfish', nameEn: 'Blobfish', cat: 'water', emoji: '🐟', model: '/models/Blobfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_bluegoldfish', name: 'Blue Goldfish', nameEn: 'Blue Goldfish', cat: 'water', emoji: '🐟', model: '/models/BlueGoldfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_bluetang', name: 'Blue Tang', nameEn: 'Blue Tang', cat: 'water', emoji: '🐟', model: '/models/BlueTang.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_butterflyfish', name: 'Butterflyfish', nameEn: 'Butterflyfish', cat: 'water', emoji: '🐟', model: '/models/ButterflyFish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_cardinalfish', name: 'Cardinalfish', nameEn: 'Cardinalfish', cat: 'water', emoji: '🐟', model: '/models/CardinalFish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_clownfish', name: 'Clownfish', nameEn: 'Clownfish', cat: 'water', emoji: '🐠', model: '/models/Clownfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_coralgrouper', name: 'Coral Grouper', nameEn: 'Coral Grouper', cat: 'water', emoji: '🐟', model: '/models/CoralGrouper.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_cowfish', name: 'Cowfish', nameEn: 'Cowfish', cat: 'water', emoji: '🐟', model: '/models/Cowfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_flatfish', name: 'Flatfish', nameEn: 'Flatfish', cat: 'water', emoji: '🐟', model: '/models/Flatfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_flowerhorn', name: 'Flowerhorn', nameEn: 'Flowerhorn', cat: 'water', emoji: '🐟', model: '/models/FlowerHorn.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_goblinshark', name: 'Goblin Shark', nameEn: 'Goblin Shark', cat: 'water', emoji: '🦈', model: '/models/GoblinShark.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_goldfish', name: 'Goldfish', nameEn: 'Goldfish', cat: 'water', emoji: '🐟', model: '/models/Goldfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_humphead', name: 'Humphead', nameEn: 'Humphead', cat: 'water', emoji: '🐟', model: '/models/Humphead.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_koi', name: 'Koi Fish', nameEn: 'Koi Fish', cat: 'water', emoji: '🐟', model: '/models/Koi.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_lionfish', name: 'Lionfish', nameEn: 'Lionfish', cat: 'water', emoji: '🐟', model: '/models/Lionfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_mandarinfish', name: 'Mandarin Fish', nameEn: 'Mandarin Fish', cat: 'water', emoji: '🐟', model: '/models/MandarinFish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_moorishidol', name: 'Moorish Idol', nameEn: 'Moorish Idol', cat: 'water', emoji: '🐟', model: '/models/MoorishIdol.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_parrotfish', name: 'Parrotfish', nameEn: 'Parrotfish', cat: 'water', emoji: '🐟', model: '/models/ParrotFish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_piranha', name: 'Piranha', nameEn: 'Piranha', cat: 'water', emoji: '🐟', model: '/models/Piranha.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_puffer', name: 'Pufferfish', nameEn: 'Pufferfish', cat: 'water', emoji: '🐡', model: '/models/Puffer.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_redsnapper', name: 'Red Snapper', nameEn: 'Red Snapper', cat: 'water', emoji: '🐟', model: '/models/RedSnapper.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_royalgramma', name: 'Royal Gramma', nameEn: 'Royal Gramma', cat: 'water', emoji: '🐟', model: '/models/RoyalGramma.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_shark', name: 'Shark', nameEn: 'Shark', cat: 'water', emoji: '🦈', model: '/models/Shark.fbx', format: 'fbx', sound: '/sounds/whale.mp3' },
  { id: 'cute_sunfish', name: 'Sunfish', nameEn: 'Sunfish', cat: 'water', emoji: '🐟', model: '/models/Sunfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_swordfish', name: 'Swordfish', nameEn: 'Swordfish', cat: 'water', emoji: '🐟', model: '/models/Swordfish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_tang', name: 'Tang', nameEn: 'Tang', cat: 'water', emoji: '🐟', model: '/models/Tang.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_tetra', name: 'Tetra', nameEn: 'Tetra', cat: 'water', emoji: '🐟', model: '/models/Tetra.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_tuna', name: 'Tuna', nameEn: 'Tuna', cat: 'water', emoji: '🐟', model: '/models/Tuna.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_turbot', name: 'Turbot', nameEn: 'Turbot', cat: 'water', emoji: '🐟', model: '/models/Turbot.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_yellowtang', name: 'Yellow Tang', nameEn: 'Yellow Tang', cat: 'water', emoji: '🐟', model: '/models/YellowTang.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_zebraclownfish', name: 'Zebra Clownfish', nameEn: 'Zebra Clownfish', cat: 'water', emoji: '🐠', model: '/models/ZebraClownFish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'cute_boat', name: 'Boat', nameEn: 'Boat', cat: 'environment', emoji: '🚤', model: '/models/Boat.fbx', format: 'fbx', sound: '/sounds/whale.mp3' },
  { id: 'cute_dock_long', name: 'Long Dock', nameEn: 'Long Dock', cat: 'environment', emoji: '🚢', model: '/models/Dock_Long.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'cute_dock_stairs', name: 'Dock Stairs', nameEn: 'Dock Stairs', cat: 'environment', emoji: '🚢', model: '/models/Dock_Stairs.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'cute_dock_wide', name: 'Wide Dock', nameEn: 'Wide Dock', cat: 'environment', emoji: '🚢', model: '/models/Dock_Wide.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fishing_rod_1', name: 'Fishing Rod Lvl 1', nameEn: 'Fishing Rod Lvl 1', cat: 'weapon', emoji: '🎣', model: '/models/FishingRod_Lvl1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fishing_rod_2', name: 'Fishing Rod Lvl 2', nameEn: 'Fishing Rod Lvl 2', cat: 'weapon', emoji: '🎣', model: '/models/FishingRod_Lvl2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fishing_rod_3', name: 'Fishing Rod Lvl 3', nameEn: 'Fishing Rod Lvl 3', cat: 'weapon', emoji: '🎣', model: '/models/FishingRod_Lvl3.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fishing_rod_4', name: 'Fishing Rod Lvl 4', nameEn: 'Fishing Rod Lvl 4', cat: 'weapon', emoji: '🎣', model: '/models/FishingRod_Lvl4.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fishing_rod_5', name: 'Fishing Rod Lvl 5', nameEn: 'Fishing Rod Lvl 5', cat: 'weapon', emoji: '🎣', model: '/models/FishingRod_Lvl5.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'lure_1', name: 'Lure 1', nameEn: 'Lure 1', cat: 'weapon', emoji: '🪱', model: '/models/Lure_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'lure_2', name: 'Lure 2', nameEn: 'Lure 2', cat: 'weapon', emoji: '🪱', model: '/models/Lure_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'lure_3', name: 'Lure 3', nameEn: 'Lure 3', cat: 'weapon', emoji: '🪱', model: '/models/Lure_3.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'lure_4', name: 'Lure 4', nameEn: 'Lure 4', cat: 'weapon', emoji: '🪱', model: '/models/Lure_4.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'lure_5', name: 'Lure 5', nameEn: 'Lure 5', cat: 'weapon', emoji: '🪱', model: '/models/Lure_5.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'lure_6', name: 'Lure 6', nameEn: 'Lure 6', cat: 'weapon', emoji: '🪱', model: '/models/Lure_6.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'worm', name: 'Worm', nameEn: 'Worm', cat: 'food', emoji: '🪱', model: '/models/Worm.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_eyedrone', name: 'Eye Drone', nameEn: 'Eye Drone', cat: 'scifi', emoji: '👁️', model: '/models/Enemy_EyeDrone.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_quadshell', name: 'Quad Shell', nameEn: 'Quad Shell', cat: 'scifi', emoji: '🐚', model: '/models/Enemy_QuadShell.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_trilobite', name: 'Trilobite', nameEn: 'Trilobite', cat: 'scifi', emoji: '🦞', model: '/models/Enemy_Trilobite.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_pistol', name: 'Sci-Fi Pistol', nameEn: 'Sci-Fi Pistol', cat: 'scifi', emoji: '🔫', model: '/models/Gun_Pistol.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_revolver', name: 'Sci-Fi Revolver', nameEn: 'Sci-Fi Revolver', cat: 'scifi', emoji: '🔫', model: '/models/Gun_Revolver.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_rifle', name: 'Sci-Fi Rifle', nameEn: 'Sci-Fi Rifle', cat: 'scifi', emoji: '🔫', model: '/models/Gun_Rifle.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_smg_ammo', name: 'SMG Ammo', nameEn: 'SMG Ammo', cat: 'scifi', emoji: '🔫', model: '/models/Gun_SMG_Ammo.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_sniper', name: 'Sci-Fi Sniper', nameEn: 'Sci-Fi Sniper', cat: 'scifi', emoji: '🎯', model: '/models/Gun_Sniper.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_sniper_ammo', name: 'Sniper Ammo', nameEn: 'Sniper Ammo', cat: 'scifi', emoji: '🎯', model: '/models/Gun_Sniper_Ammo.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_ammo', name: 'Ammo Box', nameEn: 'Ammo Box', cat: 'scifi', emoji: '📦', model: '/models/Prop_Ammo.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_ammo_closed', name: 'Ammo Closed', nameEn: 'Ammo Closed', cat: 'scifi', emoji: '📦', model: '/models/Prop_Ammo_Closed.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_ammo_small', name: 'Ammo Small', nameEn: 'Ammo Small', cat: 'scifi', emoji: '📦', model: '/models/Prop_Ammo_Small.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_barrel1', name: 'Barrel 1', nameEn: 'Barrel 1', cat: 'scifi', emoji: '🛢️', model: '/models/Prop_Barrel1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_barrel2_closed', name: 'Barrel 2 Closed', nameEn: 'Barrel 2 Closed', cat: 'scifi', emoji: '🛢️', model: '/models/Prop_Barrel2_Closed.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_barrel2_open', name: 'Barrel 2 Open', nameEn: 'Barrel 2 Open', cat: 'scifi', emoji: '🛢️', model: '/models/Prop_Barrel2_Open.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_chair', name: 'Sci-Fi Chair', nameEn: 'Sci-Fi Chair', cat: 'scifi', emoji: '🪑', model: '/models/Prop_Chair.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_chest', name: 'Sci-Fi Chest', nameEn: 'Sci-Fi Chest', cat: 'scifi', emoji: '📦', model: '/models/Prop_Chest.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_crate', name: 'Sci-Fi Crate', nameEn: 'Sci-Fi Crate', cat: 'scifi', emoji: '📦', model: '/models/Prop_Crate.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_crate_large', name: 'Large Crate', nameEn: 'Large Crate', cat: 'scifi', emoji: '📦', model: '/models/Prop_Crate_Large.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_crate_tarp', name: 'Crate Tarp', nameEn: 'Crate Tarp', cat: 'scifi', emoji: '📦', model: '/models/Prop_Crate_Tarp.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_crate_tarp_large', name: 'Large Crate Tarp', nameEn: 'Large Crate Tarp', cat: 'scifi', emoji: '📦', model: '/models/Prop_Crate_Tarp_Large.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_desk_l', name: 'L-Desk', nameEn: 'L-Desk', cat: 'scifi', emoji: '🪑', model: '/models/Prop_Desk_L.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_desk_medium', name: 'Medium Desk', nameEn: 'Medium Desk', cat: 'scifi', emoji: '🪑', model: '/models/Prop_Desk_Medium.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_desk_small', name: 'Small Desk', nameEn: 'Small Desk', cat: 'scifi', emoji: '🪑', model: '/models/Prop_Desk_Small.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_grenade', name: 'Grenade', nameEn: 'Grenade', cat: 'scifi', emoji: '💣', model: '/models/Prop_Grenade.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_healthpack', name: 'Health Pack', nameEn: 'Health Pack', cat: 'scifi', emoji: '❤️', model: '/models/Prop_HealthPack.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_healthpack_tube', name: 'Health Tube', nameEn: 'Health Tube', cat: 'scifi', emoji: '❤️', model: '/models/Prop_HealthPack_Tube.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_keycard', name: 'Key Card', nameEn: 'Key Card', cat: 'scifi', emoji: '🔑', model: '/models/Prop_KeyCard.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_locker', name: 'Locker', nameEn: 'Locker', cat: 'scifi', emoji: '🗄️', model: '/models/Prop_Locker.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_mine', name: 'Mine', nameEn: 'Mine', cat: 'scifi', emoji: '💣', model: '/models/Prop_Mine.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_mug', name: 'Sci-Fi Mug', nameEn: 'Sci-Fi Mug', cat: 'scifi', emoji: '☕', model: '/models/Prop_Mug.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_satellite', name: 'Satellite Dish', nameEn: 'Satellite Dish', cat: 'scifi', emoji: '📡', model: '/models/Prop_SatelliteDish.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_shelves_thin_short', name: 'Thin Short Shelves', nameEn: 'Thin Short Shelves', cat: 'scifi', emoji: '🗄️', model: '/models/Prop_Shelves_ThinShort.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_shelves_thin_tall', name: 'Thin Tall Shelves', nameEn: 'Thin Tall Shelves', cat: 'scifi', emoji: '🗄️', model: '/models/Prop_Shelves_ThinTall.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_shelves_wide_short', name: 'Wide Short Shelves', nameEn: 'Wide Short Shelves', cat: 'scifi', emoji: '🗄️', model: '/models/Prop_Shelves_WideShort.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_shelves_wide_tall', name: 'Wide Tall Shelves', nameEn: 'Wide Tall Shelves', cat: 'scifi', emoji: '🗄️', model: '/models/Prop_Shelves_WideTall.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_syringe', name: 'Syringe', nameEn: 'Syringe', cat: 'scifi', emoji: '💉', model: '/models/Prop_Syringe.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'scifi_eyedrone_gltf', name: 'Eye Drone GLTF', nameEn: 'Eye Drone GLTF', cat: 'scifi', emoji: '👁️', model: '/models/Enemy_EyeDrone.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_quadshell_gltf', name: 'Quad Shell GLTF', nameEn: 'Quad Shell GLTF', cat: 'scifi', emoji: '🐚', model: '/models/Enemy_QuadShell.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_trilobite_gltf', name: 'Trilobite GLTF', nameEn: 'Trilobite GLTF', cat: 'scifi', emoji: '🦞', model: '/models/Enemy_Trilobite.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_pistol_gltf', name: 'Sci-Fi Pistol GLTF', nameEn: 'Sci-Fi Pistol GLTF', cat: 'scifi', emoji: '🔫', model: '/models/Gun_Pistol.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_revolver_gltf', name: 'Sci-Fi Revolver GLTF', nameEn: 'Sci-Fi Revolver GLTF', cat: 'scifi', emoji: '🔫', model: '/models/Gun_Revolver.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_rifle_gltf', name: 'Sci-Fi Rifle GLTF', nameEn: 'Sci-Fi Rifle GLTF', cat: 'scifi', emoji: '🔫', model: '/models/Gun_Rifle.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_sniper_gltf', name: 'Sci-Fi Sniper GLTF', nameEn: 'Sci-Fi Sniper GLTF', cat: 'scifi', emoji: '🎯', model: '/models/Gun_Sniper.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_satellite_gltf', name: 'Satellite Dish GLTF', nameEn: 'Satellite Dish GLTF', cat: 'scifi', emoji: '📡', model: '/models/Prop_SatelliteDish.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_grenade_gltf', name: 'Grenade GLTF', nameEn: 'Grenade GLTF', cat: 'scifi', emoji: '💣', model: '/models/Prop_Grenade.gltf', sound: '/sounds/dog.mp3' },
  { id: 'scifi_healthpack_gltf', name: 'Health Pack GLTF', nameEn: 'Health Pack GLTF', cat: 'scifi', emoji: '❤️', model: '/models/Prop_HealthPack.gltf', sound: '/sounds/dog.mp3' },
  { id: 'modular_arrow', name: 'Arrow', nameEn: 'Arrow', cat: 'weapon', emoji: '🏹', model: '/models/Arrow.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_axe', name: 'Axe', nameEn: 'Axe', cat: 'weapon', emoji: '🪓', model: '/models/Axe.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_axe_double', name: 'Double Axe', nameEn: 'Double Axe', cat: 'weapon', emoji: '🪓', model: '/models/Axe_Double.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_axe_small', name: 'Small Axe', nameEn: 'Small Axe', cat: 'weapon', emoji: '🪓', model: '/models/Axe_Small.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_bow_evil', name: 'Evil Bow', nameEn: 'Evil Bow', cat: 'weapon', emoji: '🏹', model: '/models/Bow_Evil.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_bow_golden', name: 'Golden Bow', nameEn: 'Golden Bow', cat: 'weapon', emoji: '🏹', model: '/models/Bow_Golden.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_bow_wooden', name: 'Wooden Bow', nameEn: 'Wooden Bow', cat: 'weapon', emoji: '🏹', model: '/models/Bow_Wooden.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_bow_wooden2', name: 'Wooden Bow 2', nameEn: 'Wooden Bow 2', cat: 'weapon', emoji: '🏹', model: '/models/Bow_Wooden2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_claymore', name: 'Claymore', nameEn: 'Claymore', cat: 'weapon', emoji: '⚔️', model: '/models/Claymore.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_dagger', name: 'Dagger', nameEn: 'Dagger', cat: 'weapon', emoji: '🗡️', model: '/models/Dagger.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_dagger2', name: 'Dagger 2', nameEn: 'Dagger 2', cat: 'weapon', emoji: '🗡️', model: '/models/Dagger_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_hammer_double', name: 'Double Hammer', nameEn: 'Double Hammer', cat: 'weapon', emoji: '🔨', model: '/models/Hammer_Double.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_hammer_small', name: 'Small Hammer', nameEn: 'Small Hammer', cat: 'weapon', emoji: '🔨', model: '/models/Hammer_Small.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_scythe', name: 'Scythe', nameEn: 'Scythe', cat: 'weapon', emoji: '⚔️', model: '/models/Scythe.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_shield_celtic', name: 'Celtic Shield', nameEn: 'Celtic Shield', cat: 'weapon', emoji: '🛡️', model: '/models/Shield_Celtic_Golden.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_shield_heater', name: 'Heater Shield', nameEn: 'Heater Shield', cat: 'weapon', emoji: '🛡️', model: '/models/Shield_Heater.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_shield_heater2', name: 'Heater Shield 2', nameEn: 'Heater Shield 2', cat: 'weapon', emoji: '🛡️', model: '/models/Shield_Heater_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_shield_round', name: 'Round Shield', nameEn: 'Round Shield', cat: 'weapon', emoji: '🛡️', model: '/models/Shield_Round.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_shield_round2', name: 'Round Shield 2', nameEn: 'Round Shield 2', cat: 'weapon', emoji: '🛡️', model: '/models/Shield_Round_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_spear', name: 'Spear', nameEn: 'Spear', cat: 'weapon', emoji: '🔱', model: '/models/Spear.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_sword', name: 'Sword', nameEn: 'Sword', cat: 'weapon', emoji: '⚔️', model: '/models/Sword.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_sword2', name: 'Sword 2', nameEn: 'Sword 2', cat: 'weapon', emoji: '⚔️', model: '/models/Sword_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_sword_big', name: 'Big Sword', nameEn: 'Big Sword', cat: 'weapon', emoji: '⚔️', model: '/models/Sword_Big.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'modular_sword_golden', name: 'Golden Sword', nameEn: 'Golden Sword', cat: 'weapon', emoji: '⚔️', model: '/models/Sword_Golden.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_apple', name: 'Apple', nameEn: 'Apple', cat: 'food', emoji: '🍎', model: '/models/Apple.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_apple_green', name: 'Green Apple', nameEn: 'Green Apple', cat: 'food', emoji: '🍏', model: '/models/Apple_Green.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_avocado', name: 'Avocado', nameEn: 'Avocado', cat: 'food', emoji: '🥑', model: '/models/Avocado.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_banana', name: 'Banana', nameEn: 'Banana', cat: 'food', emoji: '🍌', model: '/models/Banana.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_bread', name: 'Bread', nameEn: 'Bread', cat: 'food', emoji: '🍞', model: '/models/Bread.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_bread_slice', name: 'Bread Slice', nameEn: 'Bread Slice', cat: 'food', emoji: '🍞', model: '/models/Bread_Slice.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_broccoli', name: 'Broccoli', nameEn: 'Broccoli', cat: 'food', emoji: '🥦', model: '/models/Broccoli.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_burger', name: 'Burger', nameEn: 'Burger', cat: 'food', emoji: '🍔', model: '/models/Burger.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_burger_large', name: 'Large Burger', nameEn: 'Large Burger', cat: 'food', emoji: '🍔', model: '/models/BurgerLarge.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_carrot', name: 'Carrot', nameEn: 'Carrot', cat: 'food', emoji: '🥕', model: '/models/Carrot.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_cheeseburger', name: 'Cheeseburger', nameEn: 'Cheeseburger', cat: 'food', emoji: '🍔', model: '/models/Cheeseburger.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_chicken_leg', name: 'Chicken Leg', nameEn: 'Chicken Leg', cat: 'food', emoji: '🍗', model: '/models/ChickenLeg.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_chocolate', name: 'Chocolate Bar', nameEn: 'Chocolate Bar', cat: 'food', emoji: '🍫', model: '/models/ChocolateBar.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_coconut', name: 'Coconut', nameEn: 'Coconut', cat: 'food', emoji: '🥥', model: '/models/Coconut.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_cooking_pot', name: 'Cooking Pot', nameEn: 'Cooking Pot', cat: 'food', emoji: '🍲', model: '/models/CookingPot.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_cooking_pot_soup', name: 'Soup Pot', nameEn: 'Soup Pot', cat: 'food', emoji: '🍲', model: '/models/CookingPot_Soup.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_corndog', name: 'Corndog', nameEn: 'Corndog', cat: 'food', emoji: '🌭', model: '/models/Corndog.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_croissant', name: 'Croissant', nameEn: 'Croissant', cat: 'food', emoji: '🥐', model: '/models/Croissant.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_cupcake', name: 'Cupcake', nameEn: 'Cupcake', cat: 'food', emoji: '🧁', model: '/models/Cupcake.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_donut', name: 'Donut', nameEn: 'Donut', cat: 'food', emoji: '🍩', model: '/models/Donut1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_egg', name: 'Egg', nameEn: 'Egg', cat: 'food', emoji: '🥚', model: '/models/Egg_Whole.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_eggplant', name: 'Eggplant', nameEn: 'Eggplant', cat: 'food', emoji: '🍆', model: '/models/Eggplant.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_fish', name: 'Fish', nameEn: 'Fish', cat: 'food', emoji: '🐟', model: '/models/Fish.fbx', format: 'fbx', sound: '/sounds/fish.mp3' },
  { id: 'food_fries', name: 'Fries', nameEn: 'Fries', cat: 'food', emoji: '🍟', model: '/models/Fries.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_hotdog', name: 'Hotdog', nameEn: 'Hotdog', cat: 'food', emoji: '🌭', model: '/models/Hotdog.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_icecream', name: 'Ice Cream', nameEn: 'Ice Cream', cat: 'food', emoji: '🍦', model: '/models/IceCream_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_icecream_cone', name: 'Ice Cream Cone', nameEn: 'Ice Cream Cone', cat: 'food', emoji: '🍦', model: '/models/IceCream_Cone.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_ketchup', name: 'Ketchup', nameEn: 'Ketchup', cat: 'food', emoji: '🍅', model: '/models/KetchupBottle.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_lettuce', name: 'Lettuce', nameEn: 'Lettuce', cat: 'food', emoji: '🥬', model: '/models/Lettuce.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_mushroom', name: 'Mushroom', nameEn: 'Mushroom', cat: 'food', emoji: '🍄', model: '/models/Mushroom.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_orange', name: 'Orange', nameEn: 'Orange', cat: 'food', emoji: '🍊', model: '/models/Orange.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_pancake', name: 'Pancake', nameEn: 'Pancake', cat: 'food', emoji: '🥞', model: '/models/Pancake.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_pepper_green', name: 'Green Pepper', nameEn: 'Green Pepper', cat: 'food', emoji: '🫑', model: '/models/Pepper_Green.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_pepper_red', name: 'Red Pepper', nameEn: 'Red Pepper', cat: 'food', emoji: '🫑', model: '/models/Pepper_Red.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_pizza', name: 'Pizza', nameEn: 'Pizza', cat: 'food', emoji: '🍕', model: '/models/Pizza.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_pizza_slice', name: 'Pizza Slice', nameEn: 'Pizza Slice', cat: 'food', emoji: '🍕', model: '/models/Pizza_Slice.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_plate', name: 'Plate', nameEn: 'Plate', cat: 'food', emoji: '🍽️', model: '/models/Plate.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_popsicle', name: 'Popsicle', nameEn: 'Popsicle', cat: 'food', emoji: '🍧', model: '/models/Popsicle_Chocolate.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_pumpkin', name: 'Pumpkin', nameEn: 'Pumpkin', cat: 'food', emoji: '🎃', model: '/models/Pumpkin.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_sausage', name: 'Sausage', nameEn: 'Sausage', cat: 'food', emoji: '🌭', model: '/models/Sausage_Cooked.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_soda', name: 'Soda', nameEn: 'Soda', cat: 'food', emoji: '🥤', model: '/models/Soda.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_steak', name: 'Steak', nameEn: 'Steak', cat: 'food', emoji: '🥩', model: '/models/Steak.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_sushi', name: 'Sushi', nameEn: 'Sushi', cat: 'food', emoji: '🍣', model: '/models/Sushi_Nigiri1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_sushi_roll', name: 'Sushi Roll', nameEn: 'Sushi Roll', cat: 'food', emoji: '🍣', model: '/models/Sushi_Roll1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_knife', name: 'Kitchen Knife', nameEn: 'Kitchen Knife', cat: 'food', emoji: '🔪', model: '/models/Knife.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'food_tomato', name: 'Tomato', nameEn: 'Tomato', cat: 'food', emoji: '🍅', model: '/models/Tomato.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_anvil', name: 'Anvil', nameEn: 'Anvil', cat: 'fantasy', emoji: '🔨', model: '/models/Anvil.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_axe_bronze', name: 'Bronze Axe', nameEn: 'Bronze Axe', cat: 'fantasy', emoji: '🪓', model: '/models/Axe_Bronze.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_banner', name: 'Banner', nameEn: 'Banner', cat: 'fantasy', emoji: '🚩', model: '/models/Banner_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_barrel', name: 'Barrel', nameEn: 'Barrel', cat: 'fantasy', emoji: '🛢️', model: '/models/Barrel.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_bench', name: 'Bench', nameEn: 'Bench', cat: 'fantasy', emoji: '🪑', model: '/models/Bench.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_book', name: 'Fantasy Book', nameEn: 'Fantasy Book', cat: 'fantasy', emoji: '📚', model: '/models/Book_5.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_bookcase', name: 'Bookcase', nameEn: 'Bookcase', cat: 'fantasy', emoji: '📚', model: '/models/Bookcase_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_book_stack', name: 'Book Stack', nameEn: 'Book Stack', cat: 'fantasy', emoji: '📚', model: '/models/Book_Stack_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_bottle', name: 'Fantasy Bottle', nameEn: 'Fantasy Bottle', cat: 'fantasy', emoji: '🍾', model: '/models/Bottle_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_bucket', name: 'Wooden Bucket', nameEn: 'Wooden Bucket', cat: 'fantasy', emoji: '🪣', model: '/models/Bucket_Wooden_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_cabinet', name: 'Cabinet', nameEn: 'Cabinet', cat: 'fantasy', emoji: '🗄️', model: '/models/Cabinet.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_cage', name: 'Cage', nameEn: 'Cage', cat: 'fantasy', emoji: '⛓️', model: '/models/Cage_Small.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_candle', name: 'Candle', nameEn: 'Candle', cat: 'fantasy', emoji: '🕯️', model: '/models/Candle_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_cauldron', name: 'Cauldron', nameEn: 'Cauldron', cat: 'fantasy', emoji: '🏺', model: '/models/Cauldron.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_chair', name: 'Fantasy Chair', nameEn: 'Fantasy Chair', cat: 'fantasy', emoji: '🪑', model: '/models/Chair_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_chalice', name: 'Chalice', nameEn: 'Chalice', cat: 'fantasy', emoji: '🏆', model: '/models/Chalice.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_chandelier', name: 'Chandelier', nameEn: 'Chandelier', cat: 'fantasy', emoji: '✨', model: '/models/Chandelier.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_chest', name: 'Wooden Chest', nameEn: 'Wooden Chest', cat: 'fantasy', emoji: '📦', model: '/models/Chest_Wood.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_coin', name: 'Coin', nameEn: 'Coin', cat: 'fantasy', emoji: '🪙', model: '/models/Coin.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_crate', name: 'Wooden Crate', nameEn: 'Wooden Crate', cat: 'fantasy', emoji: '📦', model: '/models/Crate_Wooden.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_crate_metal', name: 'Metal Crate', nameEn: 'Metal Crate', cat: 'fantasy', emoji: '📦', model: '/models/Crate_Metal.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_key', name: 'Golden Key', nameEn: 'Golden Key', cat: 'fantasy', emoji: '🔑', model: '/models/Key_Gold.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_lantern', name: 'Wall Lantern', nameEn: 'Wall Lantern', cat: 'fantasy', emoji: '🏮', model: '/models/Lantern_Wall.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_mug', name: 'Fantasy Mug', nameEn: 'Fantasy Mug', cat: 'fantasy', emoji: '🍺', model: '/models/Mug.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_pickaxe', name: 'Bronze Pickaxe', nameEn: 'Bronze Pickaxe', cat: 'fantasy', emoji: '⛏️', model: '/models/Pickaxe_Bronze.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_potion', name: 'Potion', nameEn: 'Potion', cat: 'fantasy', emoji: '🧪', model: '/models/Potion_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_potion_2', name: 'Potion 2', nameEn: 'Potion 2', cat: 'fantasy', emoji: '🧪', model: '/models/Potion_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_pouch', name: 'Pouch', nameEn: 'Pouch', cat: 'fantasy', emoji: '👛', model: '/models/Pouch_Large.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_rope', name: 'Rope', nameEn: 'Rope', cat: 'fantasy', emoji: '🪢', model: '/models/Rope_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_scroll', name: 'Scroll', nameEn: 'Scroll', cat: 'fantasy', emoji: '📜', model: '/models/Scroll_1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_shelf', name: 'Shelf', nameEn: 'Shelf', cat: 'fantasy', emoji: '🗄️', model: '/models/Shelf_Simple.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_shield', name: 'Wooden Shield', nameEn: 'Wooden Shield', cat: 'fantasy', emoji: '🛡️', model: '/models/Shield_Wooden.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_stool', name: 'Stool', nameEn: 'Stool', cat: 'fantasy', emoji: '🪑', model: '/models/Stool.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_sword_bronze', name: 'Bronze Sword', nameEn: 'Bronze Sword', cat: 'fantasy', emoji: '⚔️', model: '/models/Sword_Bronze.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_table', name: 'Large Table', nameEn: 'Large Table', cat: 'fantasy', emoji: '🪑', model: '/models/Table_Large.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_torch', name: 'Metal Torch', nameEn: 'Metal Torch', cat: 'fantasy', emoji: '🔥', model: '/models/Torch_Metal.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'fantasy_vase', name: 'Vase', nameEn: 'Vase', cat: 'fantasy', emoji: '🏺', model: '/models/Vase_2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
   { id: 'fantasy_workbench', name: 'Workbench', nameEn: 'Workbench', cat: 'fantasy', emoji: '🪑', model: '/models/Workbench.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_club', name: 'Club', nameEn: 'Club', cat: 'weapon', emoji: '🔨', model: '/models/Club.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_katana', name: 'Katana', nameEn: 'Katana', cat: 'weapon', emoji: '⚔️', model: '/models/Katana.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_shortsword', name: 'Short Sword', nameEn: 'Short Sword', cat: 'weapon', emoji: '⚔️', model: '/models/ShortSword.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_sword', name: 'Knight Sword', nameEn: 'Knight Sword', cat: 'weapon', emoji: '⚔️', model: '/models/Sword.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_helmet1', name: 'Helmet 1', nameEn: 'Helmet 1', cat: 'weapon', emoji: '🪖', model: '/models/Helmet1.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_helmet2', name: 'Helmet 2', nameEn: 'Helmet 2', cat: 'weapon', emoji: '🪖', model: '/models/Helmet2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_helmet3', name: 'Helmet 3', nameEn: 'Helmet 3', cat: 'weapon', emoji: '🪖', model: '/models/Helmet3.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'knight_shoulderpads', name: 'Shoulder Pads', nameEn: 'Shoulder Pads', cat: 'weapon', emoji: '🛡️', model: '/models/ShoulderPads.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'farm_barn', name: 'Barn', nameEn: 'Barn', cat: 'building', emoji: '🏠', model: '/models/Barn.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'farm_bigbarn', name: 'Big Barn', nameEn: 'Big Barn', cat: 'building', emoji: '🏠', model: '/models/BigBarn.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'farm_openbarn', name: 'Open Barn', nameEn: 'Open Barn', cat: 'building', emoji: '🏠', model: '/models/OpenBarn.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'farm_smallbarn', name: 'Small Barn', nameEn: 'Small Barn', cat: 'building', emoji: '🏠', model: '/models/SmallBarn.fbx', format: 'fbx', sound: '/sounds/cow.wav' },
  { id: 'farm_chickencoop', name: 'Chicken Coop', nameEn: 'Chicken Coop', cat: 'building', emoji: '🐔', model: '/models/ChickenCoop.fbx', format: 'fbx', sound: '/sounds/chicken.mp3' },
  { id: 'farm_fence', name: 'Fence', nameEn: 'Fence', cat: 'building', emoji: '🚧', model: '/models/Fence.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'farm_fence2', name: 'Fence 2', nameEn: 'Fence 2', cat: 'building', emoji: '🚧', model: '/models/Fence2.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'farm_silo', name: 'Silo', nameEn: 'Silo', cat: 'environment', emoji: '🏗️', model: '/models/Silo.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'farm_silo_house', name: 'Silo House', nameEn: 'Silo House', cat: 'environment', emoji: '🏗️', model: '/models/Silo_House.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'farm_windmill', name: 'Windmill', nameEn: 'Windmill', cat: 'environment', emoji: '🌀', model: '/models/Windmill.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'farm_tower_windmill', name: 'Tower Windmill', nameEn: 'Tower Windmill', cat: 'environment', emoji: '🌀', model: '/models/TowerWindmill.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'farm_watertower', name: 'Water Tower', nameEn: 'Water Tower', cat: 'environment', emoji: '💧', model: '/models/WaterTower.fbx', format: 'fbx', sound: '/sounds/dog.mp3' },
  { id: 'farm_well', name: 'Well', nameEn: 'Well', cat: 'environment', emoji: '🪣', model: '/models/Well.fbx', format: 'fbx', sound: '/sounds/dog.mp3' }
]

// Keep every selectable model in the folder visible in the catalogue.
const pirateIds = new Set(animals.filter(a => a.id.startsWith('pirate_')).map(a => a.id))
animals.forEach(a => {
  if (pirateIds.has(a.id)) a.cat = 'pirate'
})

function prettyAssetName(path) {
  return path.split('/').pop().replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')
}

function inferAssetCategory(path) {
  const name = path.toLowerCase()
  if (name.includes('animalspack_')) {
    if (/cat|dog|hamster/.test(name)) return 'pets'
    if (/chicken|cow|duck|goat|horse|sheep/.test(name)) return 'farm'
    if (/dolphin|fish|jellyfish|manatee|narwhal|octopus|penguin|seal|starfish|turtle|walrus|whale/.test(name)) return 'water'
    return 'wild'
  }
  if (/burger|bacon|cake|cheese|cookie|donut|egg|fishbone|fork|fryingpan|hotdog|icecream|lettuce|mushroom|pancake|peanut|pizza|plate|popsicle|pot_|sausage|sashimi|steak|sushi|tomato|turnip|waffle/.test(name)) return 'food'
  if (/characters_|dummy/.test(name)) return 'character'
  if (/ui_|gun_|weapon_|ammo|syringe|mine|healthpack|keycard/.test(name)) return 'weapon'
  if (/train|locomotive|wagon|car|vehicle|boat|ship/.test(name)) return 'vehicle'
  if (/bathroom|bed_|carpet|chair|couch|curtain|drawer|kitchen|nightstand|shelf|sofa|table_|window_|houseplant/.test(name)) return 'interior'
  if (/brick|building|column|cornice|door|entrance|floor|metal_|roof|sidewalk|stairs|street|trim_/.test(name)) return 'building'
  if (/wolf|bear|bee|buffalo|deer|fish|fox|goat|goose|hippo|hyena|lion|moose|owl|rabbit|rat|rhino|seal|shark|wasp|whale|american|anglerfish|badger|bighorn|boar|fugu|gnou|guineafowl|jellyfish|marmot|mountaingoat|pheasant|platypus/.test(name)) return 'wild'
  return 'environment'
}

function isThreeDModel(animal) {
  return /\.(fbx|gltf|glb)$/i.test(animal.model) && !/(^|\/)(UI_|Decal_)/i.test(animal.model)
}

// Curated Jungle/Wild list requested for this catalogue.
const allowedWildModelNames = new Set([
  'stag', 'wolf', 'deer', 'farmcrate_apple', 'farmcrate_empty', 'fish', 'fox',
  'prop_bucket_fishes', 'prop_crate_large', 'prop_crate_tarp_large',
  'prop_fish_mackerel', 'prop_fish_tuna',
  'animalspack_ant', 'animalspack_anteater', 'animalspack_antelope',
  'animalspack_baboon', 'animalspack_badger', 'animalspack_bear',
  'animalspack_bee', 'animalspack_bird', 'animalspack_buffalo.sunrise',
  'animalspack_butterfly', 'animalspack_capybara', 'animalspack_crab',
  'animalspack_coyote', 'animalspack_dragonfly', 'animalspack_elephant',
  'animalspack_emu', 'animalspack_fox', 'animalspack_frog',
  'animalspack_giraffe', 'animalspack_kangaroo', 'animalspack_koala',
  'animalspack_lion', 'animalspack_lizard', 'animalspack_macaw',
  'animalspack_monkey', 'animalspack_moose antlers', 'animalspack_ostrich',
  'animalspack_parrot', 'animalspack_porcupine', 'animalspack_rabbit',
  'animalspack_raccoon', 'animalspack_rhino', 'animalspack_salamander',
  'animalspack_scorpion', 'animalspack_skunk', 'animalspack_sloth',
  'animalspack_snake', 'animalspack_spider', 'animalspack_tiger',
  'animalspack_turkey vulture', 'animalspack_wolf', 'animalspack_zebra'
])

function isAllowedWildAsset(animal) {
  const stem = animal.model.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  return allowedWildModelNames.has(stem)
}

function emojiForAsset(path, category) {
  const name = path.toLowerCase()
  const animalEmoji = [
    [/antelope|stag|deer|moose/, '🦌'], [/ant/, '🐜'], [/anteater/, '🦡'],
    [/baboon|monkey/, '🐒'], [/badger/, '🦡'], [/bear/, '🐻'], [/bee/, '🐝'],
    [/bird|emu|ostrich|turkey|macaw|parrot/, '🐦'], [/buffalo/, '🦬'],
    [/butterfly/, '🦋'], [/capybara/, '🦫'], [/cat/, '🐈'], [/chicken/, '🐔'],
    [/cow/, '🐄'], [/coyote|wolf|fox/, '🐺'], [/crab/, '🦀'], [/dolphin/, '🐬'],
    [/dragonfly/, '🪰'], [/duck/, '🦆'], [/elephant/, '🐘'], [/fish/, '🐟'],
    [/frog/, '🐸'], [/giraffe/, '🦒'], [/goat/, '🐐'], [/hamster/, '🐹'],
    [/horse/, '🐴'], [/jellyfish/, '🪼'], [/kangaroo/, '🦘'], [/koala/, '🐨'],
    [/lion/, '🦁'], [/lizard|salamander/, '🦎'], [/manatee|narwhal|whale/, '🐋'],
    [/octopus/, '🐙'], [/penguin/, '🐧'], [/porcupine|hedgehog/, '🦔'],
    [/rabbit/, '🐇'], [/raccoon/, '🦝'], [/rhino/, '🦏'], [/scorpion/, '🦂'],
    [/seal|walrus/, '🦭'], [/sheep/, '🐑'], [/skunk/, '🦨'], [/sloth/, '🦥'],
    [/snake/, '🐍'], [/spider/, '🕷️'], [/starfish/, '⭐'], [/tiger/, '🐅'],
    [/turtle/, '🐢'], [/zebra/, '🦓'], [/wasp/, '🐝'], [/fish/, '🐟']
  ]
  if (name.includes('animalspack_') || category === 'wild' || category === 'water' || category === 'farm' || category === 'pets') {
    const match = animalEmoji.find(([pattern]) => pattern.test(name))
    if (match) return match[1]
  }
  if (category === 'food') return '🍽️'
  if (category === 'building') return '🏠'
  if (category === 'vehicle') return '🚗'
  if (category === 'weapon') return '⚔️'
  if (category === 'fantasy') return '✨'
  return '📦'
}

for (const model of [...extraModelPaths, ...cityModelPaths, ...animalsPackModelPaths, ...fantasyModelPaths]) {
  const filename = model.split('/').pop()
  const id = `asset_${filename.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`
  animals.push({
    id,
    name: prettyAssetName(model),
    nameEn: prettyAssetName(model),
    cat: fantasyModelPaths.includes(model) ? 'fantasy' : inferAssetCategory(model),
    emoji: emojiForAsset(model, fantasyModelPaths.includes(model) ? 'fantasy' : inferAssetCategory(model)),
    model,
    format: filename.toLowerCase().endsWith('.fbx') ? 'fbx' : undefined,
    sound: '/sounds/dog.mp3'
  })
}

// Prefer the verified GLB files from Animals.undefined-glb for matching wild assets.
// These files contain their geometry/materials together and avoid broken legacy GLTF exports.
const verifiedAnimalGlbByStem = new Map([
  ['wolf', '/models/AnimalsPack_Wolf.glb'],
  ['fox', '/models/AnimalsPack_Fox.glb'],
  ['fish', '/models/AnimalsPack_Fish.glb'],
  ['frog', '/models/AnimalsPack_Frog.glb'],
  ['rabbit', '/models/AnimalsPack_Rabbit.glb'],
  ['rhino', '/models/AnimalsPack_Rhino.glb'],
  ['snake', '/models/AnimalsPack_Snake.glb'],
  ['spider', '/models/AnimalsPack_Spider.glb'],
  ['tiger', '/models/AnimalsPack_Tiger.glb'],
  ['whale', '/models/AnimalsPack_Whale.glb']
])

animals.forEach(animal => {
  const stem = animal.model.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
  const verifiedModel = verifiedAnimalGlbByStem.get(stem)
  if (verifiedModel) {
    animal.model = verifiedModel
    animal.format = undefined
  }
})

animals.forEach(animal => {
  if (isAllowedWildAsset(animal)) animal.cat = 'wild'
  else if (animal.cat === 'wild') animal.cat = 'environment'
})

const sfxList = [
  { id: 'click', label: 'Click', desc: 'Button / UI click' },
  { id: 'pop', label: 'Pop', desc: 'Tap / bubble pop' },
  { id: 'correct', label: 'Correct', desc: 'Sahi jawab' },
  { id: 'wrong', label: 'Wrong', desc: 'Galat jawab' },
  { id: 'win', label: 'Win', desc: 'Level complete / jeet' },
  { id: 'coin', label: 'Coin', desc: 'Coin / point collect' }
]

const catLabels = { all: 'Sab', farm: 'Khet / Farm', wild: 'Jungle / Wild', pets: 'Paltoo / Pets', dinosaur: 'Dinosaur / Jansher', enemy: 'Enemies / Dushman', water: 'Water Animals / Jalchari', vehicle: 'Vehicles / Gaadiyan', weapon: 'Weapons / Hathiyaar', environment: 'Environment / Mahaul', character: 'Characters / Character', food: 'Food / Khana', building: 'Buildings / Imarate', pirate: 'Pirate / Sutandar', interior: 'Interior / Ghar Ka Saman', scifi: 'Sci-Fi / Vigyan Kalp', fantasy: 'Fantasy / Jadoo Ka Duniya' }

const loader = new GLTFLoader()
const objLoader = new OBJLoader()
const mtlLoader = new MTLLoader()
const fbxLoader = new FBXLoader()
let mixer = null
let currentObject = null
let currentAnimalId = null
let clock = new THREE.Clock()
let animNames = []

const stageEl = document.getElementById('stage')
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setSize(stageEl.clientWidth, stageEl.clientHeight)
renderer.shadowMap.enabled = true
renderer.outputColorSpace = THREE.SRGBColorSpace
stageEl.appendChild(renderer.domElement)

const thumbnailRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
thumbnailRenderer.setPixelRatio(1)
thumbnailRenderer.setSize(96, 96, false)
let thumbnailQueue = Promise.resolve()

function renderCardThumbnail(animal, target) {
  thumbnailQueue = thumbnailQueue.then(async () => {
    if (!target?.isConnected) return
    const miniScene = new THREE.Scene()
    miniScene.add(new THREE.HemisphereLight(0xffffff, 0x78909c, 2.2))
    const miniLight = new THREE.DirectionalLight(0xffffff, 2.5)
    miniLight.position.set(3, 5, 4)
    miniScene.add(miniLight)
    const miniCamera = new THREE.PerspectiveCamera(35, 1, 0.01, 100)
    const modelUrl = encodeURI(animal.model)
    const loaded = await new Promise((resolve, reject) => {
      if (animal.format === 'fbx') fbxLoader.load(modelUrl, resolve, undefined, reject)
      else loader.load(modelUrl, result => resolve(result.scene), undefined, reject)
    })
    const root = loaded.scene || loaded
    applyModelCorrection(animal, root)
    root.traverse(node => {
      if (!node.isMesh) return
      node.castShadow = true
      node.receiveShadow = true
      const materials = Array.isArray(node.material) ? node.material : [node.material]
      materials.forEach(material => prepareMaterial(material, node.name))
    })
    miniScene.add(root)
    const box = new THREE.Box3().setFromObject(root)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const maxSize = Math.max(size.x, size.y, size.z)
    if (!Number.isFinite(maxSize) || maxSize <= 0) return
    root.position.sub(center)
    root.scale.setScalar(2.5 / maxSize)
    miniCamera.position.set(0, 0.45, 4.8)
    miniCamera.lookAt(0, 0.2, 0)
    thumbnailRenderer.render(miniScene, miniCamera)
    target.innerHTML = `<img src="${thumbnailRenderer.domElement.toDataURL('image/png')}" alt="${animal.nameEn}" />`
  }).catch(error => {
    console.warn('Thumbnail unavailable:', animal.id, error)
  })
}

const scene = new THREE.Scene()
scene.background = new THREE.Color(0xb3e5fc)

const camera = new THREE.PerspectiveCamera(45, renderer.domElement.clientWidth / renderer.domElement.clientHeight, 0.1, 100)
camera.position.set(0, 2, 6)
camera.lookAt(0, 0.8, 0)

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true
controls.target.set(0, 0.8, 0)
controls.minDistance = 2
controls.maxDistance = 14
controls.enablePan = false
controls.autoRotate = true
controls.autoRotateSpeed = 2.5

const hemi = new THREE.HemisphereLight(0xffffff, 0x79c76e, 0.9)
scene.add(hemi)
const ambient = new THREE.AmbientLight(0xffffff, 1.2) // Increased ambient light
scene.add(ambient)
const dir = new THREE.DirectionalLight(0xffffff, 2.5) // Increased directional light
dir.position.set(4, 6, 3)
dir.castShadow = true
dir.shadow.mapSize.width = 2048
dir.shadow.mapSize.height = 2048
dir.shadow.camera.near = 0.5
dir.shadow.camera.far = 50
dir.shadow.camera.left = -10
dir.shadow.camera.right = 10
dir.shadow.camera.top = 10
dir.shadow.camera.bottom = -10
scene.add(dir)
const ground = new THREE.Mesh(
  new THREE.CircleGeometry(5, 48),
  new THREE.MeshStandardMaterial({ color: 0x7ec850, roughness: 1 })
)
ground.rotation.x = -Math.PI / 2
ground.receiveShadow = true
scene.add(ground)

const audioCtx = new (window.AudioContext || window.webkitAudioContext)()
const buffers = {}
function loadAudio(url) {
  if (buffers[url]) return Promise.resolve(buffers[url])
  return fetch(url).then(r => r.arrayBuffer()).then(data => audioCtx.decodeAudioData(data)).then(buf => { buffers[url] = buf; return buf })
}
function playBuffered(animalId) {
  const animal = animals.find(a => a.id === animalId)
  if (!animal || !animal.sound) return
  loadAudio(animal.sound).then(buf => {
    const src = audioCtx.createBufferSource()
    src.buffer = buf
    src.connect(audioCtx.destination)
    src.start()
  })
}

function createEmojiSprite(emoji) {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  ctx.font = '96px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(emoji, 64, 64)
  const texture = new THREE.CanvasTexture(canvas)
  const material = new THREE.SpriteMaterial({ map: texture })
  const sprite = new THREE.Sprite(material)
  sprite.scale.set(2, 2, 1)
  return sprite
}

function prepareMaterial(material, meshName = '') {
  if (!material) return
  material.side = THREE.DoubleSide
  material.opacity = 1
  material.transparent = false
  if (material.map) {
    material.map.colorSpace = THREE.SRGBColorSpace
    material.map.needsUpdate = true
  }
  material.needsUpdate = true
}

function applyModelCorrection(animal, root) {
  if (!root) return
  // The AnimalsPack rabbit was authored on its side; turn it upright before framing.
  if (animal.id === 'rabbit') root.rotation.x = -Math.PI / 2

  // Some vehicle files were exported standing on their nose. If height is clearly
  // the longest axis, lay only those vehicles onto their normal driving plane.
  if (animal.cat === 'vehicle') {
    root.updateMatrixWorld(true)
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3())
    if (size.y > size.x * 1.45 && size.y > size.z * 1.45) {
      if (size.x >= size.z) root.rotation.z += Math.PI / 2
      else root.rotation.x += Math.PI / 2
    }
  }
}

function restoreEnemyColor(animal, material, meshName = '') {
  if (animal.cat !== 'enemy' || material.map || !material.color) return
  const detailName = `${material.name} ${meshName}`.toLowerCase()
  if (/eye|pupil|teeth|tongue|claw|white/.test(detailName)) return
  const colors = {
    frog: 0x5fae45,
    rat: 0x8b8178,
    snake: 0x4f8f42,
    snake_angry: 0xb94b3f,
    spider: 0x43363d,
    wasp: 0xd1a52f
  }
  const color = colors[animal.id]
  const isNeutral = material.color.r > 0.88 && material.color.g > 0.88 && material.color.b > 0.88
  if (color && isNeutral) material.color.setHex(color)
  material.needsUpdate = true
}

function clearStage() {
  const old = scene.getObjectByName('animal-root')

  if (mixer) {
    mixer.stopAllAction()
    mixer = null
  }

  if (old) {
    scene.remove(old)
  }

  currentObject = null
  animNames = []
}

function fitModelToView(modelContainer) {
  modelContainer.updateMatrixWorld(true)

  // Original bounding box
  let box = new THREE.Box3().setFromObject(modelContainer)

  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())

  const maxDimension = Math.max(size.x, size.y, size.z)

  if (!Number.isFinite(maxDimension) || maxDimension <= 0) {
    console.warn('Invalid model size:', currentAnimalId, size)
    return
  }

  // Get current animal to determine appropriate size
  const currentAnimal = animals.find(a => a.id === currentAnimalId)
  let targetSize = 4.5 // Default size for animals

  if (currentAnimal?.cat === 'weapon') {
    targetSize = 2.0 // Smaller size for weapons
  } else if (currentAnimal?.cat === 'vehicle') {
    targetSize = 4.0 // Slightly smaller for vehicles
  } else if (currentAnimal?.cat === 'environment') {
    targetSize = 3.0 // Medium size for environment objects
  } else if (currentAnimal?.cat === 'character') {
    targetSize = 4.5 // Normal size for characters
  } else if (currentAnimal?.cat === 'food') {
    targetSize = 2.5 // Smaller size for food items
  } else if (currentAnimal?.cat === 'building') {
    targetSize = 3.5 // Medium size for building parts
  } else if (currentAnimal?.cat === 'pirate') {
    targetSize = 4.5 // Normal size for pirate characters
  } else if (currentAnimal?.cat === 'interior') {
    targetSize = 3.5 // Medium size for interior items
  } else if (currentAnimal?.cat === 'scifi') {
    targetSize = 3.0 // Medium size for sci-fi items
  } else if (currentAnimal?.cat === 'fantasy') {
    targetSize = 3.0 // Medium size for fantasy items
  } else if (currentAnimal?.id?.includes('ship') || currentAnimal?.id?.includes('boat')) {
    targetSize = 5.0 // Larger size for ships and boats
  } else if (currentAnimal?.id?.includes('barn') || currentAnimal?.id?.includes('windmill') || currentAnimal?.id?.includes('silo') || currentAnimal?.id?.includes('watertower')) {
    targetSize = 4.0 // Larger size for farm buildings
  } else if (currentAnimal?.id?.includes('man_') || currentAnimal?.id?.includes('woman_')) {
    targetSize = 4.5 // Normal size for men and women characters
  } else if (currentAnimal?.id?.includes('cute_')) {
    targetSize = 3.0 // Smaller size for cute fish
  } else if (currentAnimal?.id?.includes('fishing_rod') || currentAnimal?.id?.includes('lure_')) {
    targetSize = 2.5 // Smaller size for fishing equipment
  }

  // Normalize model
  const scale = targetSize / maxDimension

  modelContainer.scale.setScalar(scale)
  modelContainer.updateMatrixWorld(true)

  // Get new box after scale
  box = new THREE.Box3().setFromObject(modelContainer)

  const scaledCenter = box.getCenter(new THREE.Vector3())

  // Center horizontally
  modelContainer.position.x -= scaledCenter.x
  modelContainer.position.z -= scaledCenter.z

  // Put feet/base on ground
  modelContainer.position.y -= box.min.y

  modelContainer.updateMatrixWorld(true)

  // Final bounding box
  const finalBox = new THREE.Box3().setFromObject(modelContainer)
  const finalSize = finalBox.getSize(new THREE.Vector3())
  const finalCenter = finalBox.getCenter(new THREE.Vector3())

  // OrbitControls target
  controls.target.set(
    finalCenter.x,
    finalCenter.y,
    finalCenter.z
  )

  // Automatically position camera based on model size
  const maxSize = Math.max(
    finalSize.x,
    finalSize.y,
    finalSize.z
  )

  const fov = THREE.MathUtils.degToRad(camera.fov)
  const distance = (maxSize / 2) / Math.tan(fov / 2)

  camera.position.set(
    finalCenter.x,
    finalCenter.y + maxSize * 0.25,
    finalCenter.z + distance * 1.5
  )

  camera.lookAt(finalCenter)
  controls.update()
  return true
}

function pickClip(requested) {
  const rq = requested.toLowerCase()
  const exact = animNames.find(n => n.toLowerCase() === rq)
  if (exact) return exact
  const fuzzy = animNames.find(n => n.toLowerCase().includes(rq))
  if (fuzzy) return fuzzy
  const idle = animNames.find(n => n.toLowerCase().includes('idle')) || animNames[0]
  return idle
}

function playAnimation(requested) {
  if (!currentObject || !mixer) return
  if (!currentObject.animations || currentObject.animations.length === 0) return

  const clipName = pickClip(requested)
  const clip = currentObject.animations.find(c => c.name === clipName)
  if (!clip) return

  mixer.stopAllAction()
  const action = mixer.clipAction(clip)
  action.reset().setLoop(THREE.LoopRepeat, Infinity)

  // Check animation speed based on animal type
  const currentAnimal = animals.find(a => a.id === currentAnimalId)
  const isWaterAnimal = currentAnimal?.cat === 'water'
  const isVehicle = currentAnimal?.cat === 'vehicle'
  const isWeapon = currentAnimal?.cat === 'weapon'
  const isEnvironment = currentAnimal?.cat === 'environment'
  const isCharacter = currentAnimal?.cat === 'character'
  const isFood = currentAnimal?.cat === 'food'
  const isBuilding = currentAnimal?.cat === 'building'
  const isPirate = currentAnimal?.cat === 'pirate'
  const isInterior = currentAnimal?.cat === 'interior'
  const isSciFi = currentAnimal?.cat === 'scifi'
  const isFantasy = currentAnimal?.cat === 'fantasy'
  const isKnight = currentAnimal?.id === 'knight_character'
  const isPerson = currentAnimal?.id?.includes('man_') || currentAnimal?.id?.includes('woman_')
  const isCuteFish = currentAnimal?.id?.includes('cute_') && currentAnimal?.cat === 'water'

  if (isWaterAnimal) {
    action.timeScale = 2.0 // Faster swimming animation
  } else if (isCuteFish) {
    action.timeScale = 2.0 // Faster swimming animation for cute fish
  } else if (isVehicle) {
    action.timeScale = 1.5 // Faster vehicle animation
  } else if (isWeapon) {
    action.timeScale = 1.0 // Normal speed for weapons
  } else if (isEnvironment) {
    action.timeScale = 1.0 // Normal speed for environment objects
  } else if (isCharacter) {
    action.timeScale = 1.0 // Normal speed for characters
  } else if (isKnight) {
    action.timeScale = 1.0 // Normal speed for knight
  } else if (isPerson) {
    action.timeScale = 1.0 // Normal speed for men and women
  } else if (isFood) {
    action.timeScale = 1.0 // Normal speed for food items
  } else if (isBuilding) {
    action.timeScale = 1.0 // Normal speed for building parts
  } else if (isPirate) {
    action.timeScale = 1.0 // Normal speed for pirate characters
  } else if (isInterior) {
    action.timeScale = 1.0 // Normal speed for interior items
  } else if (isSciFi) {
    action.timeScale = 1.0 // Normal speed for sci-fi items
  } else if (isFantasy) {
    action.timeScale = 1.0 // Normal speed for fantasy items
  } else {
    action.timeScale = 1.0 // Normal speed for other animals
  }

  action.play()
  document.getElementById('anim-select').value = requested
}

async function showAnimal(animal) {
  if (!animal) return
  currentAnimalId = animal.id
  document.getElementById('stage-overlay').classList.add('hidden')
  document.getElementById('stage-title').textContent = `${animal.emoji} ${animal.name} (${animal.nameEn})`
  document.getElementById('stage-sub').textContent = catLabels[animal.cat] + ' · ' + animal.model.split('/').pop()
  
  // Enable animation controls for FBX, GLTF, and GLB, disable for OBJ only
  const animSelect = document.getElementById('anim-select')
  if (animal.format === 'obj') {
    animSelect.disabled = true
    animSelect.innerHTML = '<option value="">No animations (OBJ)</option>'
  } else {
    animSelect.disabled = false
    animSelect.innerHTML = `
      <option value="Walk">Walk</option>
      <option value="Idle">Idle</option>
      <option value="Gallop">Gallop</option>
      <option value="Eating">Eat</option>
      <option value="Attack">Attack</option>
    `
  }
  
  try {
    let root
    const isObj = animal.format === 'obj'
    const isFbx = animal.format === 'fbx'
    const modelUrl = encodeURI(animal.model)
    
    if (isObj) {
      // Load OBJ with MTL materials
      const objPromise = new Promise((res, rej) => {
        if (animal.mtl) {
          mtlLoader.load(animal.mtl, (materials) => {
            materials.preload()
            objLoader.setMaterials(materials)
             objLoader.load(modelUrl, res, undefined, rej)
          }, undefined, rej)
        } else {
           objLoader.load(modelUrl, res, undefined, rej)
        }
      })
      
      const obj = await objPromise
      clearStage()
      
      // Create parent container and add OBJ to it
      const modelContainer = new THREE.Group()
      modelContainer.name = 'animal-root'
      modelContainer.add(obj)
      scene.add(modelContainer)
      
      root = obj
      root.traverse(c => {
        if (c.isMesh) { 
          c.castShadow = true; c.receiveShadow = true
          // Basic material setup
          if (c.material) {
            const materials = Array.isArray(c.material) ? c.material : [c.material]
            materials.forEach(mat => prepareMaterial(mat, c.name))
          } else {
            // Fallback material if none exists
            c.material = new THREE.MeshStandardMaterial({ 
              color: 0x888888,
              side: THREE.DoubleSide 
            })
          }
        }
      })
      currentObject = modelContainer
      animNames = [] // OBJ files don't have animations
      
      // Apply automatic framing to container
       applyModelCorrection(animal, root)
       if (!fitModelToView(modelContainer)) throw new Error('OBJ has no visible geometry')
    } else if (isFbx) {
      // Load FBX file (preserve original materials untouched)
       const fbx = await new Promise((res, rej) => fbxLoader.load(modelUrl, res, undefined, rej))
      clearStage()
      
      // Create parent container and add FBX root to it
      const modelContainer = new THREE.Group()
      modelContainer.name = 'animal-root'
      modelContainer.add(fbx)
      scene.add(modelContainer)
      
      root = fbx
      root.traverse(c => {
        if (c.isMesh) {
          c.castShadow = true
          c.receiveShadow = true

          const materials = Array.isArray(c.material)
            ? c.material
            : [c.material]

          materials.forEach(mat => {
            if (!mat) return
            prepareMaterial(mat, c.name)
            restoreEnemyColor(animal, mat, c.name)

            // Make angry snake visually different (red tint)
            if (animal.id === 'snake_angry' && mat.color) {
              mat.color.multiplyScalar(0.5) // Darken the color
              mat.color.r = Math.min(1, mat.color.r + 0.3) // Add red tint
            }

            // Vehicle-specific material fixes (cars often have glass/metal issues)
            if (animal.cat === 'vehicle' && mat.color) {
              // Ensure vehicle materials are properly opaque
              mat.opacity = 1
              mat.transparent = false
            }

            // Food and building - simple material fix
            if ((animal.cat === 'food' || animal.cat === 'building') && mat.color) {
              // Ensure proper material settings
              mat.opacity = 1
              mat.transparent = false
              mat.side = THREE.DoubleSide

              // For MeshPhongMaterial, enhance properties
              if (mat.type === 'MeshPhongMaterial') {
                mat.shininess = Math.max(mat.shininess || 0, 30)
                if (!mat.specular) {
                  mat.specular = new THREE.Color(0x222222)
                }
              }
            }

          })
        }
      })
      animNames = fbx.animations.map(c => c.name)
      modelContainer.animations = fbx.animations
      currentObject = modelContainer
      
      // Apply automatic framing to container
       applyModelCorrection(animal, root)
       if (!fitModelToView(modelContainer)) throw new Error('FBX has no visible geometry')
    } else {
      // Load GLTF/GLB file (preserve original materials untouched)
       const gltf = await new Promise((res, rej) => loader.load(modelUrl, res, undefined, rej))
      clearStage()
      
      // Create parent container and add GLTF scene to it
      const modelContainer = new THREE.Group()
      modelContainer.name = 'animal-root'
      modelContainer.add(gltf.scene)
      scene.add(modelContainer)
      
      root = gltf.scene
      root.traverse(c => {
        if (c.isMesh) { 
          c.castShadow = true; c.receiveShadow = true
          const materials = Array.isArray(c.material) ? c.material : [c.material]
          materials.forEach(mat => prepareMaterial(mat, c.name))
        }
      })
      animNames = gltf.animations.map(c => c.name)
      modelContainer.animations = gltf.animations
      currentObject = modelContainer
      
      // Apply automatic framing to container
       applyModelCorrection(animal, root)
       if (!fitModelToView(modelContainer)) throw new Error('GLTF/GLB has no visible geometry')
    }

    if (!isObj) {
      mixer = new THREE.AnimationMixer(root)

      // Try to play appropriate animation based on animal type
      if (animNames.length > 0) {
        let initialAnim
        let secondaryAnim

        // Priority order for initial animation
        if (animal.cat === 'enemy' || animal.id === 'wasp') {
          // For enemies/wasp: prefer flying over walk
          initialAnim = animNames.find(n => n.toLowerCase().includes('fly')) ||
                       animNames.find(n => n.toLowerCase().includes('walk')) ||
                       animNames[0]
        } else if (animal.cat === 'vehicle') {
          // For vehicles: prefer drive/move animations
          initialAnim = animNames.find(n => n.toLowerCase().includes('drive')) ||
                       animNames.find(n => n.toLowerCase().includes('move')) ||
                       animNames.find(n => n.toLowerCase().includes('run')) ||
                       animNames.find(n => n.toLowerCase().includes('walk')) ||
                       animNames[0]
        } else if (animal.cat === 'weapon') {
          // For weapons: prefer attack/fire/idle animations
          initialAnim = animNames.find(n => n.toLowerCase().includes('attack')) ||
                       animNames.find(n => n.toLowerCase().includes('fire')) ||
                       animNames.find(n => n.toLowerCase().includes('shoot')) ||
                       animNames.find(n => n.toLowerCase().includes('idle')) ||
                       animNames.find(n => n.toLowerCase().includes('stand')) ||
                       animNames[0]
        } else if (animal.cat === 'character') {
          // For characters: prefer walk/run/idle animations
          initialAnim = animNames.find(n => n.toLowerCase().includes('walk')) ||
                       animNames.find(n => n.toLowerCase().includes('run')) ||
                       animNames.find(n => n.toLowerCase().includes('idle')) ||
                       animNames.find(n => n.toLowerCase().includes('stand')) ||
                       animNames[0]
        } else if (animal.id === 'knight_character') {
          // For knight: prefer attack then walk/idle
          initialAnim = animNames.find(n => n.toLowerCase().includes('attack')) ||
                       animNames.find(n => n.toLowerCase().includes('walk')) ||
                       animNames.find(n => n.toLowerCase().includes('idle')) ||
                       animNames.find(n => n.toLowerCase().includes('stand')) ||
                       animNames[0]
        } else if (animal.id?.includes('man_') || animal.id?.includes('woman_')) {
          // For men and women: prefer walk/run/idle animations
          initialAnim = animNames.find(n => n.toLowerCase().includes('walk')) ||
                       animNames.find(n => n.toLowerCase().includes('run')) ||
                       animNames.find(n => n.toLowerCase().includes('idle')) ||
                       animNames.find(n => n.toLowerCase().includes('stand')) ||
                       animNames[0]
        } else if (animal.cat === 'water') {
          // For water animals: prefer swim over walk/fly
          initialAnim = animNames.find(n => n.toLowerCase().includes('swim')) ||
                       animNames.find(n => n.toLowerCase().includes('swimming')) ||
                       animNames.find(n => n.toLowerCase().includes('walk')) ||
                       animNames.find(n => n.toLowerCase().includes('fly')) ||
                       animNames[0]
        } else if (animal.id?.includes('cute_') && animal.cat === 'water') {
          // For cute fish: prefer swim animations
          initialAnim = animNames.find(n => n.toLowerCase().includes('swim')) ||
                       animNames.find(n => n.toLowerCase().includes('swimming')) ||
                       animNames.find(n => n.toLowerCase().includes('idle')) ||
                       animNames[0]
        } else if (animal.cat === 'food') {
          // For food: static objects usually no animations
          initialAnim = animNames[0] // Just use first available if any
        } else if (animal.cat === 'building') {
          // For buildings: static objects usually no animations
          initialAnim = animNames[0] // Just use first available if any
        } else if (animal.cat === 'pirate') {
          // For pirate: prefer walk/idle animations
          initialAnim = animNames.find(n => n.toLowerCase().includes('walk')) ||
                       animNames.find(n => n.toLowerCase().includes('idle')) ||
                       animNames.find(n => n.toLowerCase().includes('stand')) ||
                       animNames[0]
        } else if (animal.cat === 'interior') {
          // For interior: static objects usually no animations
          initialAnim = animNames[0] // Just use first available if any
        } else if (animal.cat === 'scifi') {
          // For sci-fi: static objects usually no animations
          initialAnim = animNames[0] // Just use first available if any
        } else if (animal.cat === 'fantasy') {
          // For fantasy: static objects usually no animations
          initialAnim = animNames[0] // Just use first available if any
        } else if (animal.cat === 'environment') {
          // For environment: static objects usually no animations
          initialAnim = animNames[0] // Just use first available if any
        } else {
          // For other animals: prefer walk
          initialAnim = animNames.find(n => n.toLowerCase().includes('walk')) ||
                       animNames.find(n => n.toLowerCase().includes('fly')) ||
                       animNames[0]
        }

        // Priority order for secondary animation
        if (animal.cat === 'environment' || animal.cat === 'food' || animal.cat === 'building' || animal.cat === 'interior' || animal.cat === 'scifi' || animal.cat === 'fantasy') {
          // Environment, food, building, interior, sci-fi, and fantasy objects usually don't need secondary animation
          secondaryAnim = animNames[0] || null
        } else if (animal.id === 'knight_character' || animal.id?.includes('man_') || animal.id?.includes('woman_')) {
          // Knight, men, and women get secondary animation
          secondaryAnim = animNames.find(n => n.toLowerCase().includes('idle')) ||
                         animNames.find(n => n.toLowerCase().includes('stand')) ||
                         animNames[0]
        } else if (animal.id?.includes('cute_') && animal.cat === 'water') {
          // Cute fish get secondary animation
          secondaryAnim = animNames.find(n => n.toLowerCase().includes('idle')) ||
                         animNames.find(n => n.toLowerCase().includes('swim')) ||
                         animNames[0]
        } else {
          secondaryAnim = animNames.find(n => n.toLowerCase().includes('idle')) ||
                         animNames.find(n => n.toLowerCase().includes('stand')) ||
                         animNames[0]
        }

        playAnimation(initialAnim)

        setTimeout(() => {
          if (currentAnimalId === animal.id && secondaryAnim) {
            playAnimation(secondaryAnim)
          }
        }, 2500)
      }
    } else {
      mixer = null
    }
  } catch (e) {
    console.error(e)
    clearStage()
    // Show emoji icon as fallback when model fails to load
    const emojiSprite = createEmojiSprite(animal.emoji)
    emojiSprite.name = 'animal-root'
    scene.add(emojiSprite)
    currentObject = null
    mixer = null
    document.getElementById('stage-sub').textContent = 'Icon mode - 3D model not available'
  }
}

function renderGrid() {
  console.log('Rendering grid, animals count:', animals.length)
  const grid = document.getElementById('animal-cards')
  if (!grid) {
    console.error('Grid container not found!')
    return
  }
  grid.innerHTML = ''
  const activeCat = document.querySelector('.cat-tab.active')?.dataset.cat || 'all'
  let filtered = activeCat === 'all'
    ? animals
    : animals.filter(a => activeCat === 'wild'
      ? isAllowedWildAsset(a) && isThreeDModel(a)
      : a.cat === activeCat)

  if (activeCat === 'wild') {
    const seenNames = new Set()
    filtered = filtered.filter(a => {
      const key = a.name.toLowerCase()
      if (seenNames.has(key)) return false
      seenNames.add(key)
      return true
    })
  }
  
  filtered.forEach(a => {
    const card = document.createElement('div')
    card.className = 'animal-card'
    card.innerHTML = `
      <div class="card-preview"><div class="card-emoji">${a.emoji}</div></div>
      <div class="card-name">${a.name}</div>
      <div class="card-sub">${a.nameEn}</div>
      <div class="card-actions">
        <button class="btn-sound" title="Sound">🔊</button>
        <button class="btn-view" title="View">👁️</button>
      </div>
    `
    const soundBtn = card.querySelector('.btn-sound')
    const viewBtn = card.querySelector('.btn-view')
    soundBtn.addEventListener('click', (e) => {
      e.stopPropagation()
      audioCtx.resume().then(() => playBuffered(a.id))
    })
    viewBtn.addEventListener('click', (e) => {
      e.stopPropagation()
      showAnimal(a)
    })
    card.addEventListener('click', () => showAnimal(a))
    grid.appendChild(card)
    if (activeCat === 'wild') renderCardThumbnail(a, card.querySelector('.card-preview'))
  })
  
  // Update tab counts
  document.querySelector('.cat-tab[data-cat="all"]').textContent = `Sab (${animals.length})`
  Object.keys(catLabels).forEach(cat => {
    if (cat !== 'all') {
      const count = animals.filter(a => a.cat === cat).length
      const tab = document.querySelector(`.cat-tab[data-cat="${cat}"]`)
      if (tab) tab.textContent = `${catLabels[cat]} (${count})`
    }
  })
}

document.querySelectorAll('.cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'))
    tab.classList.add('active')
    renderGrid()
  })
})

document.getElementById('anim-select').addEventListener('change', (e) => {
  playAnimation(e.target.value)
})

const closeStageBtn = document.getElementById('btn-close-stage')

if (closeStageBtn) {
  closeStageBtn.addEventListener('click', () => {
    document.getElementById('stage-overlay')?.classList.remove('hidden')
    clearStage()
  })
}

function animate() {
  requestAnimationFrame(animate)
  const delta = clock.getDelta()
  if (mixer) mixer.update(delta)
  controls.update()
  renderer.render(scene, camera)
}

renderGrid()
animate()

window.addEventListener('resize', () => {
  camera.aspect = stageEl.clientWidth / stageEl.clientHeight
  camera.updateProjectionMatrix()
  renderer.setSize(stageEl.clientWidth, stageEl.clientHeight)
})
