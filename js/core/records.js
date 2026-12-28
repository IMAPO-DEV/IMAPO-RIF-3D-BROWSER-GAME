// Настройки сцены хранятся локально в браузере (localStorage).
async function Ck(Q,$){
  const key="rif-records-"+$.collection;
  let all=[];
  try{all=JSON.parse(localStorage.getItem(key))||[]}catch{}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(all))}catch{}};
  if(Q==="records.list")return{records:all.slice(0,$.limit||100)};
  if(Q==="records.create"){
    const rec={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),value:$.value,created_at:new Date().toISOString(),updated_at:new Date().toISOString()};
    all.push(rec);save();return rec;
  }
  if(Q==="records.replace"){
    const rec=all.find(r=>r.id===$.id);
    if(rec){rec.value=$.value;rec.updated_at=new Date().toISOString();save();return rec}
    const created={id:$.id,value:$.value,created_at:new Date().toISOString(),updated_at:new Date().toISOString()};
    all.push(created);save();return created;
  }
  if(Q==="records.get")return all.find(r=>r.id===$.id)||null;
  if(Q==="records.delete"){all=all.filter(r=>r.id!==$.id);save();return{deleted:true}}
  throw new Error("unknown action "+Q);
}
