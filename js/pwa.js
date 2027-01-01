(() => {
  'use strict';
  const root=document.documentElement;
  const $=id=>document.getElementById(id);
  const btn=$('installBtn'), dlg=$('installDialog'), native=$('installNative');
  const standalone=matchMedia('(display-mode: standalone)');
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  let prompt=null;
  const installed=()=>standalone.matches||navigator.standalone===true;
  function sync(){
    root.classList.toggle('app-mode',installed());
    btn.hidden=installed();
    native.hidden=!prompt;
    $('installHelp').textContent=ios?'Safariの共有ボタン（四角と上向き矢印）を押し、「ホーム画面に追加」を選びます。「Webアプリとして開く」が表示されたらオンにして追加してください。':prompt?'下のボタンでホーム画面に追加できます。':'ブラウザのメニューから「アプリをインストール」または「ホーム画面に追加」を選んでください。';
  }
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();prompt=event;sync();});
  window.addEventListener('appinstalled',()=>{prompt=null;if(dlg.open)dlg.close();sync();btn.hidden=true;});
  standalone.addEventListener?.('change',sync);
  btn.onclick=()=>{sync();if(!dlg.open)dlg.showModal();};
  $('installClose').onclick=()=>dlg.close();
  native.onclick=async()=>{
    if(!prompt)return;
    const event=prompt;prompt=null;
    try{await event.prompt();await event.userChoice;}catch{}
    sync();if(dlg.open)dlg.close();
  };
  // Reflow only the UI. Never touch the script's dialogue, game state or saved data.
  const panel=$('panel'), updateLayout=()=>{
    const mode=typeof phase==='string'?phase:'loading';
    const side=['duel','look0','paste0','drum','pick','mark','sign','chooseOne','map0','upgrade','travelMap','travel2','ch34'].includes(mode)||panel.classList.contains('fight')||panel.classList.contains('index5')||panel.classList.contains('musicRoom')||!$('namebox').hidden||$('buttons').children.length>4;
    root.dataset.gameLayout=side?'controls':'cinema';
    root.dataset.gamePhase=mode;
  };
  const observer=new MutationObserver(updateLayout);
  observer.observe(panel,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
  observer.observe($('chapter'),{childList:true,subtree:true});
  updateLayout();sync();
  if('serviceWorker' in navigator&&location.protocol!=='file:'){
    window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(error=>console.warn('PWA registration:',error)),{once:true});
  }
})();
