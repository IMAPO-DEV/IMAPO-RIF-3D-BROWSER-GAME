// RIF net connect: создание комнаты / вход по коду.
// Экран ожидания в меню (splash.js) снимается только по событиям:
//   rif-net-ready  - сервер подтвердил комнату (фаза стала "room")
//   rif-net-error  - сервер недоступен, сокет закрылся до комнаты,
//                    либо сервер прислал ошибку (неверный код и т.п.)
function buildConnect(W0,x6,nB,g$,U7,VA,openNetSocket,dB,dQ,NQ){
  const emit=(name,detail)=>{try{dispatchEvent(new CustomEvent(name,{detail}));}catch(e){}};
  const connect=(k,C,L)=>{
    if(W0.phase!=="idle")return;
    W0.phase="waking";
    x6({phase:"waking",error:null,notice:null,players:[]});
    (async()=>{
      if(await nB(),await window.__rifBuildReady,W0.disposed||W0.phase!=="waking")return;
      W0.phase="connecting";
      x6({phase:"connecting"});
      let x=!1; // сокет открылся
      let settled=!1; // уже сообщили меню результат
      const fail=(message)=>{
        if(settled)return;settled=!0;
        emit("rif-net-error",{message});
      };
      let I=openNetSocket(VA,{
        onOpen:()=>{
          x=!0;
          g$(k==="create"
            ?{type:"create",name:C,version:(window.__rifBuildHash||U7)}
            :{type:"join",code:L,name:C,version:(window.__rifBuildHash||U7)});
        },
        onMessage:(m)=>{
          dB(m);
          if(settled)return;
          if(W0.phase==="room"){
            settled=!0;
            emit("rif-net-ready",{code:W0.code||L||null});
          }else if(m&&(m.type==="error"||m.error)){
            fail(m.message||m.error||"Сервер отклонил подключение");
          }
        },
        onError:()=>{
          if(!x){
            dQ(!1);
            x6({...NQ,error:"Сервер недоступен"});
            fail("Сервер недоступен");
          }
        },
        onClose:()=>{
          if(W0.ws!==I)return;
          let m=W0.phase==="room";
          dQ(!1);
          if(m){
            x6({...NQ,notice:"Соединение потеряно"});
          }else if(!x){
            x6({...NQ,error:"Сервер недоступен"});
            fail("Сервер недоступен");
          }else{
            x6({...NQ});
            // Сокет открылся, но комната так и не подтвердилась:
            // неверный код, чужая версия билда или сервер закрыл вход.
            fail(k==="create"
              ?"Сервер закрыл соединение, комната не создана"
              :"Комната не найдена или код неверный");
          }
        }
      });
      W0.ws=I;
    })();
  };
  // Сокет уже подключён из стартового меню (кнопка «Подключиться»):
  // принимаем его, проигрываем буфер сообщений и не подключаемся заново.
  if(window.__rifPreconnect&&window.__rifPreconnect.ws){
    const pre=window.__rifPreconnect;window.__rifPreconnect=null;
    W0.phase="room";W0.ws=pre.ws;
    window.__rifNetForward=m=>{dB(m);};
    window.__rifNetClose=()=>{
      if(W0.ws!==pre.ws)return;
      dQ(!1);x6({...NQ,notice:"Соединение потеряно"});
    };
    x6({phase:"room",error:null,notice:null,players:[]});
    (pre.buffer||[]).forEach(m=>dB(m));
    emit("rif-net-ready",{code:pre.code||null});
  }
  try{
    const intent=JSON.parse(sessionStorage.getItem("rif-net")||"null");
    if(intent&&(intent.role==="host"||intent.role==="guest")){
      setTimeout(()=>{
        if(W0.disposed||W0.phase!=="idle")return;
        try{sessionStorage.removeItem("rif-net");}catch(e){}
        if(intent.role==="host")connect("create",intent.name||"Выживший");
        else connect("join",intent.name||"Выживший",intent.code);
      },0);
    }
  }catch(e){}
  return connect;
}
