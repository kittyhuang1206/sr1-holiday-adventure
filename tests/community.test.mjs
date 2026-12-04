import test from 'node:test';import assert from 'node:assert/strict';
import {connections,connectionPanel,destinations,villageInformation} from '../sr1-connections.js';
import {settings} from '../config.js';
test('all 24 discoveries have contextual links limited to official SR1 sites',()=>{assert.equal(Object.keys(connections).length,24);for(let day=1;day<=24;day++){const c=connections[day];assert.ok(c.text.length>30);assert.ok(c.links.length>=1&&c.links.length<=3);for(const l of c.links){assert.ok(['www.sr1tech.org','www.sr1cpsa.org','www.sr1ag.org','www.sr1robotics.com'].includes(new URL(l.url).hostname));assert.ok(l.label.length>8);}assert.match(connectionPanel(day),/target="_blank" rel="noopener noreferrer"/);}});
test('finale connects to all three official sites and the village has five information entries',()=>{assert.equal(new Set(connections[24].links.map(l=>new URL(l.url).hostname)).size,3);assert.equal(destinations.length,3);assert.equal(Object.keys(villageInformation).length,5)});
test('birthday review retains personalization and unrestricted saved progress configuration',()=>{assert.equal(settings.personalizedBirthday,true);assert.equal(settings.eventYear,2026);assert.equal(settings.calendarMode,'all-available');assert.equal(settings.version,'4.4')});

test('robotics program and robot activity link to SR1 Robotics',()=>{assert.equal(settings.programs.find(p=>p.title==='Robotics').source,'https://www.sr1robotics.com/');assert.equal(connections[8].links[0].url,'https://www.sr1robotics.com/');});
