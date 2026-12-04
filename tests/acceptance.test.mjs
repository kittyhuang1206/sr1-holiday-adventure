import test from 'node:test';import assert from 'node:assert/strict';
import {validTreePoint,materialDestinations} from '../game-rules.js';
import {createHistory} from '../cake-state.js';
import {settings} from '../config.js';
test('star topper extends above branches without allowing other ornaments there',()=>{assert.equal(validTreePoint(.5,.06,'star'),true);assert.equal(validTreePoint(.5,.06,'heart'),false);assert.equal(validTreePoint(.2,.06,'star'),false);assert.equal(validTreePoint(.5,.5,'heart'),true);assert.equal(validTreePoint(NaN,.3,'star'),false)});
test('tree editing history restores count and five-ornament eligibility',()=>{const h=createHistory({items:[]});for(let i=0;i<5;i++)h.commit({items:[...h.value.items,{id:i,x:.5,y:.4}]});assert.equal(h.value.items.length>=5,true);assert.equal(h.undo().items.length>=5,false);assert.equal(h.redo().items.length,5);h.commit({items:[]});assert.equal(h.value.items.length,0);assert.equal(h.undo().items.length,5);h.commit({items:[{id:8,x:.5,y:.5}]});assert.equal(h.canRedo,false)});
test('clean paper and cardboard allow reuse as well as recycling',()=>{for(const n of ['Clean paper','Cardboard box'])assert.deepEqual(materialDestinations(n),['Reuse','Recycle']);for(const n of ['Gift box','Ribbon bow'])assert.deepEqual(materialDestinations(n),['Reuse'])});
test('the single public build inherits unrestricted calendar configuration without moving progress year',()=>{assert.equal(settings.calendarMode,'all-available');assert.equal(settings.eventYear,2026);assert.equal(settings.version,'4.4')});
