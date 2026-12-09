function open(){return new Promise((resolve,reject)=>{const r=indexedDB.open('school-notifications',1);r.onupgradeneeded=()=>r.result.createObjectStore('history',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function transaction(mode,action){const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction('history',mode),request=action(tx.objectStore('history'));tx.oncomplete=()=>{db.close();resolve(request?.result);};tx.onerror=()=>{db.close();reject(tx.error);};});}
export const historyAdd=value=>transaction('readwrite',s=>s.put(value));
export const historyRead=()=>transaction('readonly',s=>s.getAll());
export const historyClear=()=>transaction('readwrite',s=>s.clear());
