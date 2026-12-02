const DB_NAME='QMAStudyDB', DB_VERSION=1, STORE_NAME='questions';
let db;
const databaseReady=new Promise((resolve,reject)=>{
 const r=indexedDB.open(DB_NAME,DB_VERSION);
 r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains(STORE_NAME)){const s=d.createObjectStore(STORE_NAME,{keyPath:'id',autoIncrement:true});s.createIndex('genre','genre');s.createIndex('category','category');questions.forEach(q=>s.add(q));}};
 r.onsuccess=()=>{db=r.result;resolve(db)};r.onerror=()=>reject(r.error);r.onblocked=()=>console.warn('別のタブを閉じてください');
});
databaseReady.catch(console.error);
async function executeTransaction(mode,operation){await databaseReady;return new Promise((resolve,reject)=>{const t=db.transaction(STORE_NAME,mode);const r=operation(t.objectStore(STORE_NAME));t.oncomplete=()=>resolve(r.result);t.onabort=t.onerror=()=>reject(t.error||r.error);});}
const getAllQuestions=()=>executeTransaction('readonly',s=>s.getAll());
const getQuestion=id=>executeTransaction('readonly',s=>s.get(id));
const addQuestion=q=>executeTransaction('readwrite',s=>s.add(q));
const updateQuestion=q=>executeTransaction('readwrite',s=>s.put(q));
const deleteQuestion=id=>executeTransaction('readwrite',s=>s.delete(id));
