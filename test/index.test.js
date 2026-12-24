const {analyze}=require('../src');const a=require('node:assert');const t=require('node:test');
t('analyze',()=>{const r=analyze('Hello world. How are you?');a.strictEqual(r.words,5);a.strictEqual(r.sentences,2);a.strictEqual(analyze('').words,0);});
