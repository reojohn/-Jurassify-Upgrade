import test from 'node:test';
import assert from 'node:assert/strict';
import { changeEntry, mergeCollections, parseBackup, serializeBackup, validateCollection, NOTE_LIMIT } from '../resources/js/lib/explorer-collection.ts';
const rex = { dinoId:'1', dinoName:'T. rex', image:'/images/dinos/trex.jpg' };
test('favorite saves and removes', () => { const saved=changeEntry([],rex,{favorite:true}); assert.equal(saved[0].favorite,true); assert.deepEqual(changeEntry(saved,rex,{favorite:false}),[]); });
test('notes do not require favorites', () => { const saved=changeEntry([],rex,{note:'A note'}); assert.equal(saved[0].favorite,false); assert.equal(saved[0].note,'A note'); });
test('removing favorite preserves note', () => { const saved=changeEntry([],rex,{favorite:true,note:'note'}); assert.equal(changeEntry(saved,rex,{favorite:false})[0].note,'note'); });
test('deleting note preserves favorite', () => { const saved=changeEntry([],rex,{favorite:true,note:'note'}); assert.equal(changeEntry(saved,rex,{note:''})[0].favorite,true); });
test('backup round trip', () => { const saved=changeEntry([],rex,{favorite:true,note:'note'}); assert.deepEqual(parseBackup(serializeBackup(saved)),saved); });
test('merge does not overwrite local notes', () => { const a=changeEntry([],rex,{note:'local'}); const b=changeEntry([],rex,{favorite:true,note:'backup'}); const merged=mergeCollections(a,b); assert.equal(merged[0].note,'local'); assert.equal(merged[0].favorite,true); });
test('reject malformed and unsafe backup', () => { assert.throws(()=>parseBackup('{}')); assert.throws(()=>validateCollection([{...rex,image:'https://example.com/a.jpg',favorite:true,note:''}])); assert.throws(()=>validateCollection([{...rex,favorite:true,note:'x'.repeat(NOTE_LIMIT+1)}])); });
test('reject duplicate IDs', () => { const item={...rex,favorite:true,note:''}; assert.throws(()=>validateCollection([item,item])); });

test('stale entry metadata cannot replace latest note', () => { const saved=changeEntry([],rex,{favorite:true,note:'new note'}); const stale={...rex,favorite:true,note:'old note'}; assert.equal(changeEntry(saved,stale,{favorite:false})[0].note,'new note'); });

test('recover earlier draft cover references without losing favorites or notes', () => {
    const old = {...rex,image:'/optimized/editorial/era-cretaceous.webp',favorite:true,note:'preserve me'};
    assert.deepEqual(validateCollection([old]), [{...old,image:'/images/dinos/trex.jpg'}]);
    assert.throws(()=>validateCollection([{...old,dinoId:'999999'}]));
});
