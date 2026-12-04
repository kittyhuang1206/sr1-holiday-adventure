import test from 'node:test';
import assert from 'node:assert/strict';
import {villageScene} from '../release-games.js';
import {materialDestinations} from '../game-rules.js';
test('a nonsequential lantern lights its own landmark rather than the first building',()=>{
 const scene=villageScene([4]);
 assert.match(scene,/building-4 glowing/);
 assert.doesNotMatch(scene,/building-0 glowing/);
 assert.match(scene,/1 of 6 lanterns illuminated/);
 assert.match(villageScene([5]),/return-tree glowing/);
 assert.equal((villageScene(6).match(/data-lit="true"/g)||[]).length,6);
});
test('every offered material accepts reuse, with recycling alternatives for plain paper and cardboard',()=>{
 for(const item of ['Gift box','Cardboard box','Ribbon bow','Clean paper'])assert(materialDestinations(item).includes('Reuse'));
 assert.deepEqual(materialDestinations('Clean paper'),['Reuse','Recycle']);
 assert.deepEqual(materialDestinations('Ribbon bow'),['Reuse']);
});
