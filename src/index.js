(function(){"use strict";var cs=new CSInterface(),doc=null,blocks=[],fonts=[],nextId=1,selectedId=null,pendingDelete=null,managed=false,managedCompId=null,dirty=false,pendingInsertIndex=null,dragId=null,placeholder=null,dropIndex=null,textGroupId=null,textGroupDraft=null,textExpandedId=null,textDragId=null,textPlaceholder=null,textDropIndex=null,pendingTextDelete=null,textDeleteReturnFocus=null,errorTimer=null,audioEditorMode='composer',imageEditorMode='composer',videoEditorMode='composer',writtenEditorMode='composer';
var I={importIcon:'<svg class="lucide" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',panel:'<svg class="lucide" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M9 9h12"/></svg>',pencil:'<svg class="lucide" viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',copy:'<svg class="lucide" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>',trash:'<svg class="lucide" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 5v5m4-5v5"/></svg>',grip:'<svg class="lucide" viewBox="0 0 24 24"><circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/></svg>',squareArrowRight:'<svg class="lucide" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m12 16 4-4-4-4"/><path d="M8 12h8"/></svg>',settings2:'<svg class="lucide" viewBox="0 0 24 24"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>',slidersHorizontal:'<svg class="lucide" viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',squarePlus:'<svg class="lucide" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8M12 8v8"/></svg>',plus:'<svg class="lucide" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',stickyNotePlus:'<svg class="lucide" viewBox="0 0 24 24"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M16 3v5h5"/><path d="M8 13h6"/><path d="M11 10v6"/></svg>',bookmark:'<svg class="lucide" viewBox="0 0 24 24"><path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/></svg>',bookText:'<svg class="lucide" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h6M8 11h8"/></svg>',arrowLeft:'<svg class="lucide" viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',back:'<svg class="lucide" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',x:'<svg class="lucide" viewBox="0 0 24 24"><path d="m18 6-12 12M6 6l12 12"/></svg>',textGroup:'<svg class="lucide" viewBox="0 0 24 24"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',composition:'<svg class="lucide" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>',squareList:'<svg class="lucide" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 8h.01M12 8h4M8 12h.01M12 12h4M8 16h.01M12 16h4"/></svg>',squareChartGantt:'<svg class="lucide" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 8h7M8 12h6M11 16h5"/></svg>',eye:'<svg class="lucide" viewBox="0 0 24 24"><path d="M2.1 12a10.5 10.5 0 0 1 19.8 0 10.5 10.5 0 0 1-19.8 0"/><circle cx="12" cy="12" r="3"/></svg>',link:'<svg class="lucide" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',chevronRight:'<svg class="lucide" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',chevronDown:'<svg class="lucide" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',chevronUp:'<svg class="lucide" viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg>',alert:'<svg class="lucide" viewBox="0 0 24 24"><path d="M10.3 2.9 1.8 17a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 2.9a2 2 0 0 0-3.4 0M12 9v4M12 17h.01"/></svg>',moreHorizontal:'<svg class="lucide" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.9" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.9" fill="currentColor" stroke="none"/></svg>'};
function $(x){return document.getElementById(x)}function host(code,cb){cs.evalScript(code,cb||function(){})}function encodedPayload(value){return encodeURIComponent(JSON.stringify(value))}function parse(raw){var d=JSON.parse(raw||'{}');if(!d.ok)throw new Error(d.error||'Host error');return d}function hideError(){if(errorTimer){clearTimeout(errorTimer);errorTimer=null}var toast=$('errorToast');if(toast.hidden)return;toast.classList.add('toast-exit');setTimeout(function(){toast.hidden=true;toast.classList.remove('toast-exit')},170)}
function showToast(message,kind,persistent){if(errorTimer){clearTimeout(errorTimer);errorTimer=null}var text=(message&&message.message)?message.message:String(message||'');$('errorText').textContent=text;var toast=$('errorToast');toast.classList.remove('toast-exit','toast-success','toast-info');if(kind==='success')toast.classList.add('toast-success');else if(kind==='info')toast.classList.add('toast-info');toast.hidden=false;toast.classList.add('toast-enter');setTimeout(function(){toast.classList.remove('toast-enter')},180);if(!persistent)errorTimer=setTimeout(hideError,5000)}function fail(e,persistent){showToast(e&&e.message?e.message:String(e),'error',persistent)}function show(v){var views=[$('splash'),$('workspace'),$('editor'),$('textGroupView')],target=v==='splash'?$('splash'):v==='workspace'?$('workspace'):v==='editor'?$('editor'):$('textGroupView');views.forEach(function(view){if(view!==target){view.classList.remove('view-enter');view.hidden=true}});target.hidden=false;target.classList.remove('view-enter');void target.offsetWidth;target.classList.add('view-enter');$('topbar').style.display=v==='splash'?'none':'flex';document.documentElement.classList.toggle('splash-view',v==='splash')}function action(svg,title,fn){var b=document.createElement('button');b.type='button';b.className='block-action';b.setAttribute('data-tooltip',title);b.innerHTML=svg;b.onclick=function(ev){ev.stopPropagation();fn()};return b}
var tooltipState={trigger:null,showTimer:null,hideTimer:null,warm:false,warmTimer:null};
function tooltipEl(){return $('csbTooltip')}
function tooltipPromote(el){if(!el||el.nodeType!==1)return;var nativeTitle=el.getAttribute('title');if(nativeTitle){if(!el.getAttribute('data-tooltip'))el.setAttribute('data-tooltip',nativeTitle);el.removeAttribute('title')}var kids=el.querySelectorAll?el.querySelectorAll('[title]'):[];Array.prototype.forEach.call(kids,function(k){var t=k.getAttribute('title');if(t){if(!k.getAttribute('data-tooltip'))k.setAttribute('data-tooltip',t);k.removeAttribute('title')}})}
function tooltipTriggerFrom(node){var el=node&&node.closest?node.closest('[data-tooltip],[title]'):null;if(el)tooltipPromote(el);return el&&el.getAttribute('data-tooltip')?el:null}
function tooltipPosition(trigger){var tip=tooltipEl(),r=trigger.getBoundingClientRect(),gap=7,margin=6;tip.style.left='0px';tip.style.top='0px';tip.hidden=false;tip.classList.add('measuring');var tr=tip.getBoundingClientRect(),left=r.left+(r.width-tr.width)/2,top=r.bottom+gap,place='below';left=Math.max(margin,Math.min(left,window.innerWidth-tr.width-margin));if(top+tr.height>window.innerHeight-margin){top=r.top-tr.height-gap;place='above'}top=Math.max(margin,Math.min(top,window.innerHeight-tr.height-margin));tip.dataset.placement=place;tip.style.left=Math.round(left)+'px';tip.style.top=Math.round(top)+'px';tip.classList.remove('measuring')}
function tooltipHide(immediate){if(tooltipState.showTimer){clearTimeout(tooltipState.showTimer);tooltipState.showTimer=null}if(tooltipState.hideTimer){clearTimeout(tooltipState.hideTimer);tooltipState.hideTimer=null}var old=tooltipState.trigger;tooltipState.trigger=null;if(old)old.removeAttribute('aria-describedby');var tip=tooltipEl();function finish(){tip.classList.remove('visible');tip.hidden=true;tip.textContent=''}if(immediate){finish()}else{tip.classList.remove('visible');tooltipState.hideTimer=setTimeout(finish,90)}}
function tooltipShow(trigger,focusMode){if(!trigger||trigger.disabled)return;var text=trigger.getAttribute('data-tooltip');if(!text)return;if(tooltipState.trigger===trigger&&tooltipEl().classList.contains('visible'))return;if(tooltipState.showTimer)clearTimeout(tooltipState.showTimer);if(tooltipState.hideTimer)clearTimeout(tooltipState.hideTimer);var delay=focusMode?140:(tooltipState.warm?100:430);tooltipState.showTimer=setTimeout(function(){tooltipHide(true);tooltipState.trigger=trigger;var tip=tooltipEl();tip.textContent=text;trigger.setAttribute('aria-describedby','csbTooltip');tooltipPosition(trigger);void tip.offsetWidth;tip.classList.add('visible');tooltipState.warm=true;if(tooltipState.warmTimer)clearTimeout(tooltipState.warmTimer);tooltipState.warmTimer=setTimeout(function(){tooltipState.warm=false},900)},delay)}
function tooltipLeave(trigger){if(tooltipState.trigger===trigger||tooltipState.showTimer){tooltipHide(false)}}
function tooltipNormalizeAll(){Array.prototype.forEach.call(document.querySelectorAll('[title]'),tooltipPromote)}
tooltipNormalizeAll();
var tooltipObserver=new MutationObserver(function(records){records.forEach(function(rec){if(rec.type==='attributes'&&rec.attributeName==='title')tooltipPromote(rec.target);Array.prototype.forEach.call(rec.addedNodes||[],function(n){tooltipPromote(n)})})});tooltipObserver.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['title']});
document.addEventListener('mouseover',function(ev){var t=tooltipTriggerFrom(ev.target);if(t)tooltipShow(t,false)},true);document.addEventListener('mouseout',function(ev){var t=tooltipTriggerFrom(ev.target);if(t&&(!ev.relatedTarget||!t.contains(ev.relatedTarget)))tooltipLeave(t)},true);document.addEventListener('focusin',function(ev){var t=tooltipTriggerFrom(ev.target);if(t)tooltipShow(t,true)},true);document.addEventListener('focusout',function(ev){var t=tooltipTriggerFrom(ev.target);if(t)tooltipLeave(t)},true);document.addEventListener('keydown',function(ev){if(ev.key==='Escape')tooltipHide(true)},true);document.addEventListener('click',function(){tooltipHide(true)},true);window.addEventListener('blur',function(){tooltipHide(true)});window.addEventListener('resize',function(){if(tooltipState.trigger&&!tooltipEl().hidden)tooltipPosition(tooltipState.trigger)});
var CSB_RELEASE_VERSION='0.22.0',CSB_UPDATE_MANIFEST='https://raw.githubusercontent.com/naowx09/credit-screen-builder/main/release/latest.json',updateManifest=null,updateCheckRunning=false,automaticUpdateChecked=false;
var CSB_THEME_KEY='csb.theme',CSB_THEME_DEFAULT='bright',CSB_WORDMARK={bright:{topbar:'assets/wordmark.svg',splash:'assets/wordmark.svg'},blueprint:{topbar:'assets/wordmark-blueprint.svg',splash:'assets/wordmark-blueprint.svg'},deep:{topbar:'assets/wordmark-hc-outline.svg',splash:'assets/wordmark-hc-outline.svg'},win95:{topbar:'assets/wordmark-win95-white.svg',splash:'assets/wordmark-win95-navy.svg'},minecraft:{topbar:'assets/minecraft/wordmark-minecraft.png',splash:'assets/minecraft/wordmark-minecraft.png'},animalcrossing:{topbar:'assets/animalcrossing/wordmark-header.png',splash:'assets/animalcrossing/wordmark-splash.png'}};
function csbNormalizeTheme(value){return value==='deep'?'deep':value==='blueprint'?'blueprint':value==='win95'?'win95':value==='minecraft'?'minecraft':value==='animalcrossing'?'animalcrossing':'bright'}
function csbWordmarkSrc(theme,where){var entry=CSB_WORDMARK[csbNormalizeTheme(theme)]||CSB_WORDMARK[CSB_THEME_DEFAULT],loc=where==='splash'?'splash':'topbar';return (entry&&(entry[loc]||entry.topbar))||'assets/wordmark.svg'}
function csbStoredTheme(){try{return csbNormalizeTheme(window.localStorage.getItem(CSB_THEME_KEY))}catch(e){return CSB_THEME_DEFAULT}}
function csbApplyTheme(theme,persist){var t=csbNormalizeTheme(theme);document.documentElement.setAttribute('data-theme',t);Array.prototype.forEach.call(document.querySelectorAll('.topbar-wordmark img,.splash-wordmark'),function(img){var src=csbWordmarkSrc(t,img.classList.contains('splash-wordmark')?'splash':'topbar');if(img.getAttribute('src')!==src)img.setAttribute('src',src)});var sel=$('themeSelect');if(sel&&sel.value!==t)sel.value=t;if(persist){try{window.localStorage.setItem(CSB_THEME_KEY,t)}catch(e){}}csbMusicSync();}
function csbWrapSplashLabel(btn,labelText){if(!btn||btn.getAttribute('data-csb-splash-label'))return;var host=btn.querySelector('.ac-label');if(!host){var existing=btn.querySelector('span');if(existing){host=existing;host.classList.add('ac-label')}else{host=document.createElement('span');host.className='ac-label';var txt=btn.textContent;btn.textContent='';host.textContent=txt;btn.appendChild(host)}}if(!host.getAttribute('data-ac-wrapped')){var text=host.textContent;while(host.firstChild)host.removeChild(host.firstChild);for(var i=0;i<text.length;i++){var ch=text.charAt(i);if(ch===' '){host.appendChild(document.createTextNode(' '));continue}var s=document.createElement('span');s.className='ac-char';s.style.setProperty('--ac-i',String(i));s.textContent=ch;host.appendChild(s)}host.setAttribute('data-ac-wrapped','1')}btn.setAttribute('data-csb-splash-label','1');if(labelText)btn.setAttribute('aria-label',labelText)}
function csbInitSplashLabels(){csbWrapSplashLabel($('newSplash'),'New Credits');csbWrapSplashLabel($('loadSplash'),'Load Credits…')}
var CSB_MUSIC_KEY='csb.music',csbMusicAudio=null,csbMusicEnabled=true,csbMusicGestureBound=false,csbMusicPlaying=false;
var csbMusicNoteIcon='<svg class="lucide" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
var csbMusicMuteIcon='<svg class="lucide" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><line x1="3" y1="3" x2="21" y2="21"/></svg>';
function csbMusicStored(){try{return window.localStorage.getItem(CSB_MUSIC_KEY)!=='off'}catch(e){return true}}
function csbMusicStore(on){try{window.localStorage.setItem(CSB_MUSIC_KEY,on?'on':'off')}catch(e){}}
function csbMusicButtons(){return document.querySelectorAll('.ac-music-btn')}
function csbMusicPaint(){
  var list=csbMusicButtons(),ac=document.documentElement.getAttribute('data-theme')==='animalcrossing';
  var tip=csbMusicEnabled?'Music on — click to mute':'Music off — click to play';
  Array.prototype.forEach.call(list,function(btn){
    btn.hidden=!ac;
    btn.setAttribute('aria-pressed',csbMusicEnabled?'true':'false');
    btn.setAttribute('aria-label',tip);btn.setAttribute('data-tooltip',tip);
    btn.classList.toggle('muted',!csbMusicEnabled);
    btn.classList.toggle('playing',!!csbMusicPlaying&&csbMusicEnabled);
    btn.innerHTML=csbMusicEnabled?csbMusicNoteIcon:csbMusicMuteIcon;
  });
}
function csbMusicBindGesture(){
  if(csbMusicGestureBound)return;csbMusicGestureBound=true;
  var fn=function(){document.removeEventListener('pointerdown',fn,true);document.removeEventListener('keydown',fn,true);csbMusicGestureBound=false;if(csbMusicEnabled)csbMusicTryPlay()};
  document.addEventListener('pointerdown',fn,true);document.addEventListener('keydown',fn,true);
}
function csbMusicTryPlay(){
  if(!csbMusicAudio||!csbMusicEnabled)return;
  if(document.documentElement.getAttribute('data-theme')!=='animalcrossing')return;
  try{
    var pr=csbMusicAudio.play();
    if(pr&&typeof pr.then==='function'){pr.then(function(){csbMusicPlaying=true;csbMusicPaint()},function(){csbMusicPlaying=false;csbMusicPaint();csbMusicBindGesture()})}
    else{csbMusicPlaying=true;csbMusicPaint()}
  }catch(e){csbMusicPlaying=false;csbMusicPaint();csbMusicBindGesture()}
}
function csbMusicPause(){
  if(csbMusicAudio){try{csbMusicAudio.pause()}catch(e){}}
  csbMusicPlaying=false;csbMusicPaint();
}
function csbMusicSync(){
  var ac=document.documentElement.getAttribute('data-theme')==='animalcrossing';
  if(ac&&csbMusicEnabled){csbMusicTryPlay()}else{csbMusicPause()}
  csbMusicPaint();
}
function csbMusicToggle(){
  csbMusicEnabled=!csbMusicEnabled;csbMusicStore(csbMusicEnabled);
  if(csbMusicEnabled){csbMusicTryPlay()}else{csbMusicPause()}
  csbMusicPaint();
}
function csbInitMusic(){
  if($('acMusicBtn'))return;
  csbMusicEnabled=csbMusicStored();
  function bind(btn){btn.onclick=function(ev){ev.stopPropagation();csbMusicToggle()}}
  var btn=document.createElement('button');btn.id='acMusicBtn';btn.type='button';btn.className='icon-button ac-music-btn';btn.hidden=true;bind(btn);
  var top=$('topbar'),gear=$('advancedBtn');
  if(top&&gear&&gear.parentNode===top)top.insertBefore(btn,gear);else document.body.appendChild(btn);
  var splash=$('splash');
  if(splash){var sb=document.createElement('button');sb.id='acMusicSplashBtn';sb.type='button';sb.className='icon-button ac-music-btn ac-music-splash-btn';sb.hidden=true;bind(sb);splash.appendChild(sb)}
  try{
    var el=document.createElement('audio');el.id='acMusicAudio';el.src='assets/animalcrossing/music/theme.mp3';el.loop=true;el.preload='auto';el.volume=0.32;el.hidden=true;
    el.addEventListener('play',function(){csbMusicPlaying=true;csbMusicPaint()});
    el.addEventListener('pause',function(){csbMusicPlaying=false;csbMusicPaint()});
    el.addEventListener('error',function(){csbMusicPlaying=false;csbMusicPaint()});
    document.body.appendChild(el);csbMusicAudio=el;
  }catch(e){csbMusicAudio=null}
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){if(csbMusicAudio){try{csbMusicAudio.pause()}catch(e){}}}
    else if(csbMusicEnabled&&document.documentElement.getAttribute('data-theme')==='animalcrossing'){csbMusicTryPlay()}
  });
  csbMusicPaint();
}
function versionParts(v){return String(v||'').replace(/^v/i,'').split('.').map(function(n){var x=parseInt(n,10);return isNaN(x)?0:x})}
function compareVersions(a,b){var aa=versionParts(a),bb=versionParts(b),len=Math.max(aa.length,bb.length);for(var i=0;i<len;i++){var av=aa[i]||0,bv=bb[i]||0;if(av>bv)return 1;if(av<bv)return -1}return 0}
function setUpdateStatus(title,text,kind,showActions){var box=$('updateStatus');$('updateStatusTitle').textContent=title||'';$('updateStatusText').textContent=text||'';box.className='update-status '+(kind||'');box.hidden=false;$('updateActions').hidden=!showActions}
function setAdvancedUpdateIndicator(on){var b=$('advancedBtn');if(!b)return;b.classList.toggle('has-update',!!on);b.setAttribute('data-tooltip',on?'Settings — update available':'Settings');b.setAttribute('aria-label',on?'Settings — update available':'Settings')}
function updatesDialogVisible(){var d=$('updatesDialog');return !!(d&&d.open)}
function checkForUpdates(silent){
  if(updateDownloading)return;
  if(updateCheckRunning){
    if(!silent||updatesDialogVisible())setUpdateStatus('Checking for updates…','Connecting to GitHub.','checking',false);
    return;
  }
  updateCheckRunning=true;
  if(!silent)setUpdateStatus('Checking for updates…','Connecting to GitHub.','checking',false);
  var xhr=new XMLHttpRequest(),url=CSB_UPDATE_MANIFEST+'?t='+Date.now();
  xhr.open('GET',url,true);xhr.timeout=10000;
  xhr.onreadystatechange=function(){
    if(xhr.readyState!==4)return;
    updateCheckRunning=false;
    var show=!silent||updatesDialogVisible();
    if(xhr.status>=200&&xhr.status<300){
      try{
        var data=JSON.parse(xhr.responseText);
        if(!data.version)throw new Error('Update manifest has no version.');
        updateManifest=data;
        var version=normalizeUpdateVersion(data.version);
        var relation=compareVersions(data.version,CSB_RELEASE_VERSION);
        if(relation>0){
          if(updateDownload&&updateDownload.version!==version)updateDownload=null;
          updateLastError='';
          setAdvancedUpdateIndicator(true);
          if(updateReadyForVersion(data.version))setUpdateStatus('Update ready',version+' is downloaded and verified. Click Install update to continue.','available',true);
          else setUpdateStatus('Update available',CSB_RELEASE_VERSION+' → '+data.version,'available',true);
          updateInstallAvailability();
        }else{
          updateDownload=null;updateLastError='';
          setAdvancedUpdateIndicator(false);
          var checkBtn=$('installUpdateBtn');if(checkBtn){checkBtn.hidden=true;checkBtn.disabled=false;checkBtn.textContent='Update'}
          if(show){
            if(relation===0)setUpdateStatus("You're up to date",data.version+' is the latest published version.','current',false);
            else setUpdateStatus("You're running a newer version",'Installed '+CSB_RELEASE_VERSION+' · Latest published '+data.version+'.','current',false);
          }
          renderUpdateBar();
        }
      }catch(err){
        if(show)setUpdateStatus('Could not check for updates','The update response was not valid.','error',false);
      }
    }else if(show)setUpdateStatus('Could not check for updates','Check your internet connection and try again.','error',false);
  };
  xhr.onerror=function(){updateCheckRunning=false;if(!silent||updatesDialogVisible())setUpdateStatus('Could not check for updates','Check your internet connection and try again.','error',false)};
  xhr.ontimeout=function(){updateCheckRunning=false;if(!silent||updatesDialogVisible())setUpdateStatus('Update check timed out','GitHub did not respond in time.','error',false)};
  try{xhr.send()}catch(err){updateCheckRunning=false;if(!silent||updatesDialogVisible())setUpdateStatus('Could not check for updates',err.message||String(err),'error',false)}
}
function updatePlatformKey(){try{if(typeof process!=='undefined'&&process.platform)return process.platform==='darwin'?'macos':process.platform==='win32'?'windows':null}catch(e){}return /Mac/i.test(navigator.platform)?'macos':/Win/i.test(navigator.platform)?'windows':null}
function updateAssetForManifest(data){var key=updatePlatformKey();if(!data||!key)return null;if(data.platforms&&data.platforms[key])return data.platforms[key];if(data.zxp&&key==='windows')return data.zxp;return null}
var updateDownload=null,updateDownloading=false,updateBusyPhase='',updateLastError='',realUpdateBridge=null;
var CSB_UPDATE_DISMISS_KEY='csb.updateDismissed',updateDismissed='';try{updateDismissed=window.localStorage.getItem(CSB_UPDATE_DISMISS_KEY)||''}catch(e){};
function nodeModule(name){try{if(window.cep_node&&typeof window.cep_node.require==='function')return window.cep_node.require(name)}catch(e){}try{if(typeof require==='function')return require(name)}catch(e){}return null}
function nodeModules(){var m={fs:nodeModule('fs'),path:nodeModule('path'),os:nodeModule('os'),crypto:nodeModule('crypto'),http:nodeModule('http'),https:nodeModule('https'),child:nodeModule('child_process')};if(!m.fs||!m.path||!m.os||!m.crypto||!m.http||!m.https||!m.child)throw new Error('CEP Node services are unavailable.');return m}
function updatePlatformLabel(){var key=updatePlatformKey();return key==='windows'?'Windows':key==='macos'?'macOS':'your system'}
function normalizeUpdateVersion(v){return String(v||'').replace(/^v/i,'')}
function normalizeUpdateHash(value){var h=String(value||'').replace(/^sha256:/i,'').replace(/^\s+|\s+$/g,'').toLowerCase();return /^[a-f0-9]{64}$/.test(h)?h:''}
function updateFileExists(filePath){try{var b=updateBridge();if(!b||typeof b.fileExists!=='function')return true;return !!b.fileExists(filePath)}catch(e){return true}}
function updateMissingFileMessage(){return 'The downloaded update file is missing. It may have been moved or deleted.'}
function updateMissingReadyDownload(){var missing=updateMissingFileMessage();updateDownload=null;updateLastError=missing;setUpdateStatus('Update Failed',missing,'error',true);updateInstallAvailability();var rd=$('updateReadyDialog');if(rd&&rd.open)rd.close();openUpdateFailedDialog(missing)}
function updateReadyForVersion(v){if(!(updateDownload&&updateDownload.path&&updateDownload.version===normalizeUpdateVersion(v)))return null;if(!updateFileExists(updateDownload.path)){updateDownload=null;return null}return updateDownload}
function renderUpdateBar(){var bar=$('updateBar');if(!bar)return;var msg=$('updateMessage'),action=$('updateAction'),dismiss=$('updateDismiss');var hasUpdate=!!(updateManifest&&compareVersions(updateManifest.version,CSB_RELEASE_VERSION)>0);var version=hasUpdate?normalizeUpdateVersion(updateManifest.version):'';var ready=hasUpdate?updateReadyForVersion(version):null;var show=hasUpdate&&(updateDownloading||updateDismissed!==version);bar.hidden=!show;if(!show)return;if(updateDownloading)msg.textContent=(updateBusyPhase==='verifying'?'Verifying Credit Screen Builder ':'Downloading Credit Screen Builder ')+version+' update…';else if(ready)msg.textContent='Credit Screen Builder '+version+' is ready to install.';else msg.textContent='Credit Screen Builder '+version+' is available.';if(action){action.disabled=!!updateDownloading;action.textContent=updateDownloading?(updateBusyPhase==='verifying'?'Verifying…':'Downloading…'):(ready?'Install update':'Download update')}if(dismiss)dismiss.disabled=!!updateDownloading}
function updateAssetFileName(url,version){var pathPart=String(url||'').split(/[?#]/)[0],name=pathPart.substring(pathPart.lastIndexOf('/')+1);try{name=decodeURIComponent(name)}catch(e){}if(!name)name='CreditScreenBuilder-'+normalizeUpdateVersion(version)+'.zxp';return name}
function updateInstallAvailability(){var btn=$('installUpdateBtn');if(!btn)return;var asset=updateAssetForManifest(updateManifest);var ready=updateReadyForVersion(updateManifest&&updateManifest.version);btn.hidden=!asset;btn.disabled=!!(!asset||updateDownloading);btn.textContent=updateDownloading?(updateBusyPhase==='verifying'?'Verifying…':'Downloading…'):ready?'Install update':updateLastError?'Try Again':'Update';var notes=$('updateNotesBtn');if(notes)notes.disabled=!!updateDownloading;var close=$('updatesClose');if(close)close.disabled=!!updateDownloading;renderUpdateBar()}
function fetchLatestUpdateManifest(){return new Promise(function(resolve,reject){var xhr=new XMLHttpRequest(),url=CSB_UPDATE_MANIFEST+'?t='+Date.now();xhr.open('GET',url,true);xhr.timeout=10000;xhr.onreadystatechange=function(){if(xhr.readyState!==4)return;if(xhr.status>=200&&xhr.status<300){try{var data=JSON.parse(xhr.responseText);if(!data.version)throw new Error('Update manifest has no version.');resolve(data)}catch(err){reject(new Error('The update response was not valid.'))}}else{reject(new Error('Could not reach GitHub to check for updates. Check your internet connection and try again.'))}};xhr.onerror=function(){reject(new Error('Could not reach GitHub to check for updates. Check your internet connection and try again.'))};xhr.ontimeout=function(){reject(new Error('Update check timed out. GitHub did not respond in time.'))};try{xhr.send()}catch(err){reject(err)}})}
function updateBridge(){if(window.__csbUpdateBridge)return window.__csbUpdateBridge;if(realUpdateBridge)return realUpdateBridge;if(!window.CSBUpdateBridge||typeof window.CSBUpdateBridge.create!=='function')throw new Error('The update runtime is unavailable. Fully quit and reopen After Effects, then try again.');realUpdateBridge=window.CSBUpdateBridge.create({version:CSB_RELEASE_VERSION});return realUpdateBridge}
function updateErrorText(err){return err&&err.message?err.message:String(err||'The update could not be completed.')}
function updateReleasePageUrl(){return updateManifest&&updateManifest.releaseUrl?updateManifest.releaseUrl:'https://github.com/naowx09/credit-screen-builder/releases'}
function anyOpenUpdateDialog(except){var ds=document.querySelectorAll('dialog[open]');for(var i=0;i<ds.length;i++){if(ds[i]!==except)return true}return false}
function openUpdateReadyDialog(){var d=$('updateReadyDialog'),ready=updateDownload;if(!d||!ready||!ready.path)return;if(!updateFileExists(ready.path)){updateMissingReadyDownload();return}$('updateReadyMessage').textContent='Credit Screen Builder '+ready.version+' is downloaded and verified.';$('updateReadyPath').textContent=ready.path;$('updateReadyPath').title=ready.path;if(!d.open)d.showModal()}
function openUpdateFailedDialog(message){var d=$('updateFailedDialog');if(!d)return;$('updateFailedMessage').textContent=String(message||'The update could not be completed.');if(!d.open)d.showModal()}
function openUpdateReleasePage(){try{openExternalUrl(updateReleasePageUrl())}catch(e){showToast(updateErrorText(e),'error')}}
function finishSoftwareUpdateDialog(){var dlg=$('updatesDialog');if(dlg&&dlg.open)dlg.close();return anyOpenUpdateDialog()}
function showUpdateCompletion(){if(finishSoftwareUpdateDialog()){showToast('Update downloaded and verified. Click Install update to continue.','success');return}openUpdateReadyDialog()}
function showUpdateFailure(message){if(finishSoftwareUpdateDialog()){showToast(message,'error');return}openUpdateFailedDialog(message)}
function startUpdateDownload(){
  if(updateDownloading)return;
  if(updateDownload&&updateDownload.path&&updateManifest&&updateDownload.version===normalizeUpdateVersion(updateManifest.version)){var ud=$('updatesDialog');if(ud&&ud.open)ud.close();if(!updateFileExists(updateDownload.path)){updateMissingReadyDownload();return}openUpdateReadyDialog();return}
  updateLastError='';updateDownloading=true;updateBusyPhase='downloading';updateInstallAvailability();
  setUpdateStatus('Checking for updates…','Confirming the latest release.','checking',false);
  fetchLatestUpdateManifest().then(function(data){
    updateManifest=data;
    var version=normalizeUpdateVersion(data.version),relation=compareVersions(data.version,CSB_RELEASE_VERSION);
    if(relation<=0){
      updateDownload=null;updateDownloading=false;updateBusyPhase='';updateLastError='';setAdvancedUpdateIndicator(false);
      var btn=$('installUpdateBtn');if(btn){btn.hidden=true;btn.disabled=false;btn.textContent='Update'}
      var notes=$('updateNotesBtn');if(notes)notes.disabled=false;
      var close=$('updatesClose');if(close)close.disabled=false;
      if(relation===0)setUpdateStatus("You're up to date",version+' is the latest published version.','current',false);
      else setUpdateStatus("You're running a newer version",'Installed '+CSB_RELEASE_VERSION+' · Latest published '+version+'.','current',false);
      renderUpdateBar();return;
    }
    if(updateDownload&&updateDownload.version!==version)updateDownload=null;
    var asset=updateAssetForManifest(data);
    if(!asset||!asset.url||!asset.sha256)throw new Error('This release does not contain a verified package for this operating system.');
    if(!/^https:\/\//i.test(String(asset.url)))throw new Error('The update download link is not secure (HTTPS required).');
    var expected=normalizeUpdateHash(asset.sha256);
    if(!expected)throw new Error('The update checksum is missing or invalid.');
    var fileName=updateAssetFileName(asset.url,version),bridge=updateBridge();
    updateDownload={version:version};updateBusyPhase='downloading';updateInstallAvailability();
    setUpdateStatus('Downloading update…','Downloading Credit Screen Builder '+version+' for '+updatePlatformLabel()+'.','checking',false);
    return bridge.fetchBytes(asset.url).then(function(bytes){
      updateBusyPhase='verifying';updateInstallAvailability();
      setUpdateStatus('Verifying update…','Checking SHA-256 before saving.','checking',false);
      var actual=String(bridge.sha256Hex(bytes)||'').toLowerCase();
      if(actual!==expected)throw new Error('The update download failed checksum verification. Nothing was saved.');
      return bridge.saveDownload(fileName,bytes).then(function(saved){
        if(!saved||!saved.path)throw new Error('The update file could not be saved.');
        updateDownload={version:version,path:saved.path,fileName:saved.fileName||fileName,sha256:actual};
        updateDismissed='';try{window.localStorage.removeItem(CSB_UPDATE_DISMISS_KEY)}catch(e){}
        updateDownloading=false;updateBusyPhase='';updateLastError='';
        setUpdateStatus('Update ready',version+' is downloaded and verified. Click Install update to continue.','available',true);
        updateInstallAvailability();showUpdateCompletion();
      });
    });
  }).catch(function(err){
    var message=updateErrorText(err);
    updateDownload=null;updateDownloading=false;updateBusyPhase='';updateLastError=message;
    setUpdateStatus('Update Failed',message,'error',true);updateInstallAvailability();showUpdateFailure(message);
  });
}
function openUpdateNotes(){var url=updateManifest&&updateManifest.releaseUrl?updateManifest.releaseUrl:'https://github.com/naowx09/credit-screen-builder/releases';try{openExternalUrl(url)}catch(e){fail(e)}}
function silentStartupUpdateCheck(){if(automaticUpdateChecked)return;automaticUpdateChecked=true;setTimeout(function(){checkForUpdates(true)},1600)}
function baseDoc(){return{schema:5,app:'Credit Screen Builder',version:'0.22.0',primaryFont:'GoogleSansFlex-Light',quoteFont:'GoogleSansFlex-Light',symbolFont:'',blocks:[],build:{name:'Credits_01',width:1920,height:1080,fps:25,mode:'Auto',duration:5}}}
function defaultTextFormatting(subtype){return{weight:subtype==='header'||subtype==='subheader'?'regular':'light'}}
function ensureTextFormatting(item){var defaults=defaultTextFormatting(item.subtype||'body');if(!item.formatting)item.formatting=defaults;if(item.formatting.weight!=='light'&&item.formatting.weight!=='regular'&&item.formatting.weight!=='medium')item.formatting.weight=item.formatting.bold===true?'regular':item.formatting.bold===false?'light':defaults.weight;if(item.formatting.bold!==undefined)delete item.formatting.bold;return item.formatting}
function newTextItem(subtype,text){subtype=subtype||'body';return{id:nextId++,subtype:subtype,visible:true,text:text||'',formatting:defaultTextFormatting(subtype)}}
function textGroupPreset(kind){var y=new Date().getFullYear();if(kind==='acknowledgements')return{id:nextId++,type:'textGroup',visible:true,items:[newTextItem('copyright','© '+y+' Curriculum Planning & Development Division\rMinistry of Education, Singapore\r\rAll rights reserved'),newTextItem('header','Acknowledgements'),newTextItem('body','The Ministry of Education wishes to thank the following\rfor permission to use copyright material:')]};if(kind==='audio-heading')return{id:nextId++,type:'textGroup',visible:true,items:[newTextItem('subheader','Audio')]};return{id:nextId++,type:'textGroup',visible:true,items:[newTextItem('body','')]}}
function writtenPreset(kind){return{id:nextId++,type:'written',visible:true,fields:{format:'authorSource',textSource:'',textSourceUrl:'',author:'',authorUrl:'',rightsHolder:'',publisher:'',year:'',license:'',licenseUrl:''}}}
function videoPreset(kind){return{id:nextId++,type:'video',visible:true,fields:{usage:'original',title:'',titleLink:'',creator:'',creatorLink:'',source:'',license:'',licenseLink:'',modifications:''}}}
function imagePreset(kind){return{id:nextId++,type:'image',visible:true,fields:{description:'',rightsHolder:''}}}
function audioPreset(kind){var fields={usage:'extracted',extracted:true,title:'',titleLink:'',source:'',sourceLink:'',creator:'',creatorLink:'',license:'',licenseLink:'',modifications:''};if(kind==='pixabay'){fields.source='Pixabay';fields.license='Pixabay Content License';fields.licenseLink='https://pixabay.com/service/license-summary/'}return{id:nextId++,type:'audio',visible:true,fields:fields}}
function exampleAudioBlock(){return audioPreset('new')}
function defaultBlocks(){return[textGroupPreset('acknowledgements'),textGroupPreset('audio-heading'),audioPreset('new')]}
function newBlock(type){return type==='textGroup'?textGroupPreset('new'):type==='image'?imagePreset('new'):type==='video'?videoPreset('new'):type==='written'?writtenPreset('new'):audioPreset('new')}
function blockFromPreset(preset){if(preset==='text-new')return textGroupPreset('new');if(preset==='text-acknowledgements')return textGroupPreset('acknowledgements');if(preset==='text-audio-heading')return textGroupPreset('audio-heading');if(preset==='audio-pixabay')return audioPreset('pixabay');if(preset==='image-new')return imagePreset('new');if(preset==='video-new')return videoPreset('new');if(preset==='written-new')return writtenPreset('new');return audioPreset('new')}
function showAddLevel(level){var root=level==='root';$('addTypeView').hidden=!root;$('addTextPresetView').hidden=level!=='text';$('addAudioPresetView').hidden=level!=='audio';$('addImagePresetView').hidden=level!=='image';$('addVideoPresetView').hidden=level!=='video';$('addWrittenPresetView').hidden=level!=='written';$('addBack').hidden=root;$('addDialogTitle').textContent=root?'Add block':level==='text'?'Text Group':level==='audio'?'Audio Credit':level==='image'?'Image Credit':level==='video'?'Video Credit':'Written Work Credit'}
function label(type){return type==='textGroup'?'Text Group':type==='image'?'Image Credit':type==='video'?'Video Credit':type==='written'?'Written Work Credit':'Audio Credit'}
function subtypeLabel(type){return{copyright:'Copyright',header:'Header',subheader:'Subheader',body:'Body Text'}[type]||'Body Text'}
function glyph(type){var icons={textGroup:I.textGroup,copyright:'<svg class="lucide" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M14 9.5a3.5 3.5 0 1 0 0 5"/></svg>',header:'<svg class="lucide" viewBox="0 0 24 24"><path d="M4 6v12M12 6v12M4 12h8M17 10l2-2v10"/></svg>',subheader:'<svg class="lucide" viewBox="0 0 24 24"><path d="M4 6v12M12 6v12M4 12h8M16 10a2 2 0 1 1 4 0c0 3-4 3-4 6h4"/></svg>',body:'<svg class="lucide" viewBox="0 0 24 24"><path d="M13 4v16M17 4v16M13 4H9a4 4 0 0 0 0 8h8"/></svg>',written:I.bookText,video:'<svg class="lucide" viewBox="0 0 24 24"><path d="m16 13 5 3V8l-5 3"/><rect width="13" height="12" x="3" y="6" rx="2"/></svg>',image:'<svg class="lucide" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>',audio:'<svg class="lucide" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'};return icons[type]}
function groupTitle(group){var items=group.items||[],i,text;for(i=0;i<items.length;i++){text=String(items[i].text||'').split(/\r|\n/)[0];if(text)return text}return'Untitled Text'}
function groupGlyph(group){var items=group.items||[];return items.length===1?glyph(items[0].subtype):glyph('textGroup')}
function sizeTokenInput(input){var field=input.parentNode,sizer=field.querySelector('.token-sizer'),text=input.value||input.placeholder||'';if(!sizer)return;sizer.textContent=text;var row=field.parentNode,max=Math.max(96,(row?row.clientWidth:280)-24),measured=Math.ceil(sizer.getBoundingClientRect().width)+10;if(field.classList.contains('link-token'))measured+=19;input.style.width=Math.min(max,Math.max(76,measured))+'px'}function refreshTokenInputs(){Array.prototype.forEach.call(document.querySelectorAll('.token-input'),sizeTokenInput)}function linkLine(url){return url?'('+url+')':''}
function audioChunks(fields){var f=fields||{},usage=f.usage||(f.extracted?'extracted':'original'),asset='',attribution='',rights='';if(f.title)asset=(usage==='extracted'?'Extracted from ':'')+'“'+f.title+'”'+linkLine(f.titleLink);if(f.creator)attribution=f.creator;if(f.source)attribution+=(attribution?' via ':'')+f.source;if(attribution&&f.creatorLink)attribution+=linkLine(f.creatorLink);if(f.license)rights=(normalize(f.license).indexOf('pixabay')>=0?'Free for use under ':'Licensed under ')+f.license+linkLine(f.licenseLink);return{asset:asset,attribution:attribution,rights:rights,modifications:f.modifications?'Modifications: '+f.modifications:''}}
function compactAudioText(fields){var c=audioChunks(fields),parts=[];if(c.asset)parts.push(c.asset);if(c.attribution)parts.push(c.attribution);if(c.rights)parts.push(c.rights);if(c.modifications)parts.push(c.modifications);return parts.join('\n')}
function audioPreview(block){return compactAudioText(block.fields||{})}
function openAudioPeek(){var block=blocks.find(function(item){return item.id===selectedId});if(!block)return;$('audioPeekText').textContent=compactAudioText(block.fields);$('audioPeek').hidden=false}
function closeAudioPeek(){$('audioPeek').hidden=true}
function summary(){var b=doc.build,fmt=b.width===3840?'UHD 4K':b.width===1280?'HD 720p':b.width===1080?'Portrait Full HD':'Full HD 1080p';$('docTitle').textContent=b.name;$('docSummary').textContent=fmt+' · '+b.fps+' fps · '+b.mode;$('docMetaText').textContent=fmt+' · '+b.fps+' fps';$('docState').textContent=managed?'Active':'New';$('docState').className='composition-status'+(managed?' active':'');$('compStateIcon').className='tile accent composition-card-icon'+(managed?' active':'');$('compStateIcon').innerHTML=I.composition;$('compStateIcon').setAttribute('data-tooltip',managed?'Active After Effects composition':'Composition will be created when Build Credits is used');$('primaryBtn').textContent=managed?'Update Credits':'Build Credits';$('compSelectBtn').disabled=!managed;$('compSelectBtn').classList.toggle('managed',managed);syncScrollControls()}
function normalizeScrollMode(mode){return mode==='Static'||mode==='Scroll'?mode:'Auto'}function syncScrollControls(){if(!doc||!doc.build)return;var b=doc.build,mode=normalizeScrollMode(b.mode),dur=Math.max(1,Math.round(Number(b.duration)||5)),isStatic=mode==='Static';Array.prototype.forEach.call(document.querySelectorAll('#scrollBar .scroll-mode'),function(btn){btn.setAttribute('aria-pressed',btn.getAttribute('data-scroll-mode')===mode?'true':'false')});var group=$('scrollDurationGroup');if(group){group.classList.toggle('is-disabled',isStatic);group.setAttribute('data-tooltip',isStatic?'Duration applies when the credits scroll':(mode==='Auto'?'Used when Auto overflows into a scroll':'Scroll duration in seconds'))}$('scrollDurationValue').textContent=dur+' s';$('scrollDurationDown').disabled=isStatic||dur<=1;$('scrollDurationUp').disabled=isStatic||dur>=600}function setScrollMode(mode){if(!doc||!doc.build)return;var next=normalizeScrollMode(mode);if(normalizeScrollMode(doc.build.mode)===next)return;doc.build.mode=next;dirty=true;summary()}function stepScrollDuration(delta){if(!doc||!doc.build)return;if(normalizeScrollMode(doc.build.mode)==='Static')return;var cur=Math.max(1,Math.round(Number(doc.build.duration)||5)),next=Math.min(600,Math.max(1,cur+delta));if(next===cur)return;doc.build.duration=next;dirty=true;summary()}var docFlashTimer=null;function flashDocHeader(){var el=$('docToolbar');if(!el)return;if(docFlashTimer)clearTimeout(docFlashTimer);el.classList.remove('loaded-flash');void el.offsetWidth;el.classList.add('loaded-flash');docFlashTimer=setTimeout(function(){docFlashTimer=null;el.classList.remove('loaded-flash')},900)}
var docMenuOpen=false;
function setDocMenu(open,focusFirst){var menu=$('docMenu'),btn=$('docMenuBtn');if(!menu||!btn)return;docMenuOpen=!!open;menu.hidden=!open;btn.setAttribute('aria-expanded',open?'true':'false');btn.classList.toggle('menu-open',!!open);if(open&&focusFirst){var first=menu.querySelector('.menu-item');if(first){try{first.focus()}catch(e){}}}}
function closeDocMenu(returnFocus){if(!docMenuOpen)return;setDocMenu(false,false);if(returnFocus){var btn=$('docMenuBtn');if(btn){try{btn.focus()}catch(e){}}}}
var settingsMenuOpen=false;
function setSettingsMenu(open,focusFirst){var menu=$('settingsMenu'),btn=$('advancedBtn');if(!menu||!btn)return;settingsMenuOpen=!!open;menu.hidden=!open;btn.setAttribute('aria-expanded',open?'true':'false');btn.classList.toggle('menu-open',!!open);if(open&&focusFirst){var first=menu.querySelector('.menu-item');if(first){try{first.focus()}catch(e){}}}}
function closeSettingsMenu(returnFocus){if(!settingsMenuOpen)return;setSettingsMenu(false,false);if(returnFocus){var btn=$('advancedBtn');if(btn){try{btn.focus()}catch(e){}}}}
function openAppearanceDialog(){var dlg=$('appearanceDialog');if(!dlg||dlg.open)return;dlg.showModal()}
function openUpdatesDialog(){var dlg=$('updatesDialog');if(!dlg)return;if(!dlg.open)dlg.showModal();checkForUpdates(false)}
function removePlaceholder(){if(placeholder&&placeholder.parentNode)placeholder.parentNode.removeChild(placeholder);placeholder=null;dropIndex=null}
function commitDrop(ev){if(ev){ev.preventDefault();ev.stopPropagation()}var sourceId=dragId;if(ev&&ev.dataTransfer){var transferred=Number(ev.dataTransfer.getData('text/plain'));if(transferred)sourceId=transferred}var destinationIndex=dropIndex;if(reorderBlocks(blocks,sourceId,destinationIndex)){doc.blocks=blocks;dirty=true}dragId=null;document.body.classList.remove('credit-drag-active');removePlaceholder();render()}
function insertPlaceholder(card,after,destinationIndex){if(placeholder&&dropIndex===destinationIndex&&placeholder.parentNode===card.parentNode)return;removePlaceholder();placeholder=document.createElement('div');placeholder.className='block-placeholder';placeholder.textContent='Drop here';dropIndex=destinationIndex;placeholder.setAttribute('data-drop-index',String(destinationIndex));placeholder.ondragenter=function(ev){ev.preventDefault();ev.stopPropagation()};placeholder.ondragover=function(ev){ev.preventDefault();ev.stopPropagation();if(ev.dataTransfer)ev.dataTransfer.dropEffect='move'};placeholder.ondrop=commitDrop;card.parentNode.insertBefore(placeholder,after?card.nextSibling:card)}
function appendEndPlaceholder(list){if(placeholder&&dropIndex===blocks.length&&placeholder.parentNode===list)return;removePlaceholder();placeholder=document.createElement('div');placeholder.className='block-placeholder';placeholder.textContent='Drop here';dropIndex=blocks.length;placeholder.setAttribute('data-drop-index',String(dropIndex));placeholder.ondragenter=function(ev){ev.preventDefault();ev.stopPropagation()};placeholder.ondragover=function(ev){ev.preventDefault();ev.stopPropagation();if(ev.dataTransfer)ev.dataTransfer.dropEffect='move'};placeholder.ondrop=commitDrop;list.appendChild(placeholder)}
function reorderBlocks(list,sourceId,destinationIndex){var from=list.findIndex(function(item){return item.id===sourceId});if(from<0||destinationIndex===null||destinationIndex<0||destinationIndex>list.length)return false;var item=list.splice(from,1)[0];if(from<destinationIndex)destinationIndex--;if(destinationIndex<0)destinationIndex=0;if(destinationIndex>list.length)destinationIndex=list.length;list.splice(destinationIndex,0,item);return true}function animateCardById(id,selector){setTimeout(function(){var el=document.querySelector(selector+'[data-id="'+id+'"]');if(el){el.classList.add('item-enter');setTimeout(function(){el.classList.remove('item-enter')},220)}},0)}
var blockTypeConfig={textGroup:{icon:'textGroup',className:'type-text'},audio:{icon:'audio',className:'type-audio'},image:{icon:'image',className:'type-image'},video:{icon:'video',className:'type-video'},written:{icon:'written',className:'type-written'}};
function setEditorTypeIcon(type){var q=blockTypeConfig[type],s=$('editorIcon');if(!q)return;s.className='editor-type-icon '+q.className;s.innerHTML=glyph(q.icon);var k=$('editorKind');if(k)k.className='kicker '+q.className}
function blockTypeIcon(type,block){return type==='textGroup'?groupGlyph(block):glyph(blockTypeConfig[type].icon)}
function openAddAt(index){pendingInsertIndex=Math.max(0,Math.min(Number(index),blocks.length));showAddLevel('root');$('addDialog').showModal()}function insertNewBlock(block){var at=typeof pendingInsertIndex==='number'?pendingInsertIndex:blocks.length;at=Math.max(0,Math.min(at,blocks.length));blocks.splice(at,0,block);pendingInsertIndex=null;dirty=true;$('addDialog').close();render();setTimeout(function(){var el=document.querySelector('.block[data-id="'+block.id+'"]');if(el){el.classList.add('newly-added');setTimeout(function(){el.classList.remove('newly-added')},650)}},0)}function makeInsertZone(index){var zone=document.createElement('div'),button=document.createElement('button');zone.className='insert-zone';button.type='button';button.className='insert-add';button.setAttribute('data-tooltip','Add credit here');button.setAttribute('aria-label','Add credit here');button.innerHTML=I.plus;button.onclick=function(ev){ev.preventDefault();ev.stopPropagation();openAddAt(index)};zone.appendChild(button);return zone}
var activeDragFollower=null;function removeDragFollower(){if(activeDragFollower&&activeDragFollower.parentNode)activeDragFollower.parentNode.removeChild(activeDragFollower);activeDragFollower=null}function moveDragFollower(ev){if(!activeDragFollower||!ev.clientX&&!ev.clientY)return;var x=ev.clientX+14,y=ev.clientY+14,w=activeDragFollower.offsetWidth||240,h=activeDragFollower.offsetHeight||50,maxX=Math.max(8,window.innerWidth-w-8),maxY=Math.max(8,window.innerHeight-h-8);activeDragFollower.style.left=Math.max(8,Math.min(x,maxX))+'px';activeDragFollower.style.top=Math.max(8,Math.min(y,maxY))+'px'}function setCardDragPreview(ev,card,kind){removeDragFollower();var ghost=card.cloneNode(true),rect=card.getBoundingClientRect(),w=Math.min(Math.max(rect.width*.78,210),260);ghost.className='drag-follower '+(kind==='text'?'drag-follower-text':'drag-follower-block');ghost.style.width=w+'px';ghost.removeAttribute('draggable');Array.prototype.forEach.call(ghost.querySelectorAll('button'),function(button){button.tabIndex=-1});document.body.appendChild(ghost);activeDragFollower=ghost;moveDragFollower(ev);if(ev.dataTransfer&&ev.dataTransfer.setDragImage){var blank=document.createElement('div');blank.style.width='1px';blank.style.height='1px';blank.style.opacity='0';blank.style.position='fixed';blank.style.left='-10px';blank.style.top='-10px';document.body.appendChild(blank);ev.dataTransfer.setDragImage(blank,0,0);setTimeout(function(){if(blank.parentNode)blank.parentNode.removeChild(blank)},0)}}document.addEventListener('dragover',moveDragFollower,true);document.addEventListener('drop',removeDragFollower,true);document.addEventListener('dragend',removeDragFollower,true);
function render(){var list=$('blockList');list.innerHTML='';list.ondragenter=function(ev){if(ev.target===list){ev.preventDefault();appendEndPlaceholder(list)}};list.ondragover=function(ev){if(ev.target===list){ev.preventDefault();appendEndPlaceholder(list)}};list.ondrop=function(ev){if(ev.target===list)commitDrop(ev)};blocks.forEach(function(block,index){var card=document.createElement('div');card.className='block'+(block.visible?'':' muted');card.dataset.id=block.id;card.draggable=true;card.ondragstart=function(ev){dragId=block.id;document.body.classList.add('credit-drag-active');ev.dataTransfer.setData('text/plain',String(block.id));ev.dataTransfer.effectAllowed='move';setCardDragPreview(ev,card,'block');setTimeout(function(){card.classList.add('drag-source','drag-lift')},0)};card.ondragover=function(ev){ev.preventDefault();if(dragId===block.id)return;var rect=card.getBoundingClientRect(),after=ev.clientY>rect.top+rect.height/2,targetIndex=blocks.findIndex(function(item){return item.id===block.id});insertPlaceholder(card,after,after?targetIndex+1:targetIndex)};card.ondrop=function(ev){if(dropIndex===null)dropIndex=blocks.findIndex(function(item){return item.id===block.id});commitDrop(ev)};card.ondragend=function(){dragId=null;document.body.classList.remove('credit-drag-active');removePlaceholder();card.classList.remove('drag-source','drag-lift')};var grip=document.createElement('div');grip.className='grip';grip.innerHTML=I.grip;var typeButton=document.createElement('button');typeButton.type='button';var tc=blockTypeConfig[block.type]||blockTypeConfig.audio;typeButton.className='block-type '+tc.className;typeButton.innerHTML=blockTypeIcon(block.type,block);typeButton.setAttribute('data-tooltip',block.visible?'Exclude block':'Include block');typeButton.onclick=function(ev){ev.stopPropagation();block.visible=!block.visible;dirty=true;render()};var main=document.createElement('div');main.className='block-main';main.innerHTML='<div class="block-title"></div><div class="block-sub"></div>';if(block.type==='textGroup'){main.children[0].textContent=groupTitle(block);main.children[1].textContent=(block.items||[]).length+((block.items||[]).length===1?' text item':' text items')}else if(block.type==='image'){main.children[0].textContent=block.fields.description||'Untitled Image';main.children[1].textContent=block.fields.rightsHolder||'No credit / rights holder'}else if(block.type==='video'){main.children[0].textContent=block.fields.title||'Untitled Video';main.children[1].textContent=block.fields.creator||block.fields.source||'Video Credit'}else if(block.type==='written'){var ws=writtenSummaryFields(block.fields);main.children[0].textContent=ws.title;main.children[1].textContent=ws.sub}else{main.children[0].textContent=block.fields.title||'Untitled Audio';main.children[1].textContent=block.fields.creator||block.fields.source||'No attribution'}main.tabIndex=0;main.setAttribute('role','button');main.setAttribute('aria-label','Edit '+label(block.type));main.onclick=function(ev){ev.stopPropagation();edit(block.id)};main.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();edit(block.id)}};card.onclick=function(ev){if(ev.target.closest&&ev.target.closest('button,.grip'))return;edit(block.id)};var actions=document.createElement('div');actions.className='block-actions';actions.appendChild(action(I.copy,'Duplicate',function(){var cp=JSON.parse(JSON.stringify(block));cp.id=nextId++;if(cp.type==='textGroup')cp.items.forEach(function(item){item.id=nextId++});blocks.splice(index+1,0,cp);dirty=true;render();animateCardById(cp.id,'.block')}));actions.appendChild(action(I.trash,'Delete',function(){pendingDelete=block.id;$('deleteMessage').textContent=block.type==='textGroup'?'Delete this Text Group and all '+(block.items||[]).length+' text items?':block.type==='image'?'Delete this Image Credit?':block.type==='video'?'Delete this Video Credit?':block.type==='written'?'Delete this Written Work Credit?':'Delete this Audio Credit?';$('deleteDialog').showModal()}));card.append(grip,typeButton,main,actions);list.appendChild(card);if(index<blocks.length-1)list.appendChild(makeInsertZone(index+1))});$('count').textContent=blocks.length+(blocks.length===1?' block':' blocks');summary()}
var pendingEditorPreset=null,pendingTextPreset=null;
function openEditorPresets(kind){var audio=kind==='audio';$('audioEditorPresets').hidden=!audio;$('textEditorPresets').hidden=audio;$('editorPresetTitle').textContent='Apply preset';$('editorPresetDialog').showModal()}
function closeEditorPresets(){$('editorPresetDialog').close();pendingEditorPreset=null}
function pixabayPresetFields(){var p=audioPreset('pixabay');return p.fields}
function applyAudioPresetNow(kind){var block=blocks.find(function(item){return item.id===selectedId});if(!block||block.type!=='audio')return;var preset=kind==='pixabay'?pixabayPresetFields():{},keys=['source','license','licenseLink'];keys.forEach(function(key){if(preset[key]!==undefined)block.fields[key]=preset[key]});writeAudioViews(block.fields);$('editorTitle').textContent=block.fields.title||'Untitled Audio';dirty=true;pendingEditorPreset=null}
function requestAudioPreset(kind){var block=blocks.find(function(item){return item.id===selectedId});if(!block)return;var preset=kind==='pixabay'?pixabayPresetFields():{},conflicts=[];['source','license','licenseLink'].forEach(function(key){if(preset[key]&&block.fields[key]&&block.fields[key]!==preset[key])conflicts.push(key==='source'?'Source / Platform':key==='license'?'Licence':'Licence URL')});$('editorPresetDialog').close();if(conflicts.length){pendingEditorPreset=kind;$('audioPresetConflictText').textContent='This will replace: '+conflicts.join(', ')+'.';$('audioPresetConfirmDialog').showModal()}else applyAudioPresetNow(kind)}
function instantiateTextPresetItems(kind){var group=textGroupPreset(kind),items=group.items||[];return items}
function requestTextPreset(kind,label){pendingTextPreset=kind;$('editorPresetDialog').close();$('textPresetActionTitle').textContent='Apply “'+label+'”';$('textPresetActionDialog').showModal()}
function applyTextPreset(replace){if(!textGroupDraft||!pendingTextPreset)return;var fresh=instantiateTextPresetItems(pendingTextPreset);if(replace)textGroupDraft.items=fresh;else Array.prototype.push.apply(textGroupDraft.items,fresh);textExpandedId=null;pendingTextPreset=null;$('textPresetActionDialog').close();renderTextItems();$('textGroupTitle').textContent=groupTitle(textGroupDraft);dirty=true}
var audioModificationsOpen={},videoModificationsOpen={};
var audioFieldMap={usage:['audioUsageField','audioFormUsage'],title:['titleField','audioFormTitle'],titleLink:['titleLinkField','audioFormTitleLink'],creator:['creatorField','audioFormCreator'],creatorLink:['creatorLinkField','audioFormCreatorLink'],source:['sourceField','audioFormSource'],license:['licenseField','audioFormLicense'],licenseLink:['licenseLinkField','audioFormLicenseLink'],modifications:['modificationsField','audioFormModifications']};
function paintModeToggle(button,composer){var text=composer?'Switch to Form view':'Switch to Composer view';button.classList.toggle('mode-active',!composer);button.setAttribute('aria-pressed',composer?'false':'true');button.setAttribute('data-tooltip',text);button.setAttribute('aria-label',text);if(tooltipState&&tooltipState.trigger===button)tooltipHide(true)}
function paintAudioMode(){var composer=audioEditorMode==='composer',button=$('audioModeToggle');$('audioComposerView').hidden=!composer;$('audioFormView').hidden=composer;button.innerHTML=composer?I.squareChartGantt:I.squareList;paintModeToggle(button,composer);if(composer)setTimeout(refreshTokenInputs,0)}
function writeAudioViews(fields){Object.keys(audioFieldMap).forEach(function(key){audioFieldMap[key].forEach(function(id){if($(id))$(id).value=fields[key]||''})});$('audioUsageField').value=$('audioFormUsage').value=fields.usage||'original';$('audioUsagePrefix').textContent=fields.usage==='extracted'?'Extracted from ':'';var open=audioModificationsOpen[selectedId];if(typeof open!=='boolean')open=audioModificationsOpen[selectedId]=!!fields.modifications;$('modificationsArea').hidden=!open;$('formModificationsArea').hidden=!open;$('addModificationsBtn').hidden=open;$('formAddModificationsBtn').hidden=open}
function setAudioModificationsVisible(show){var block=blocks.find(function(item){return item.id===selectedId});if(!block||block.type!=='audio')return;audioModificationsOpen[selectedId]=show;writeAudioViews(block.fields);if(show)(audioEditorMode==='composer'?$('modificationsField'):$('audioFormModifications')).focus()}function removeModifications(){setAudioModificationsVisible(false)}
function writtenSummaryFields(f){var fmt=f.format||'authorSource';if(fmt==='published')return{title:f.textSource||'Untitled Written Work',sub:[f.publisher,f.year].filter(Boolean).join(', ')||f.rightsHolder||'Published / Adapted'};if(fmt==='licensed')return{title:f.textSource||'Untitled Written Work',sub:f.license||'Licensed Source'};return{title:f.textSource||'Untitled Written Work',sub:f.author||'Author / Source'}}
function writtenPreviewText(f){f=f||{};var lines=[],fmt=f.format||'authorSource';if(fmt==='published'){var a='Adapted from '+(f.textSource||'')+(f.rightsHolder?' © '+f.rightsHolder:'');if(a.trim())lines.push(a);var py=[f.publisher,f.year].filter(Boolean).join(', ');if(py)lines.push(py)}else if(fmt==='licensed'){if(f.textSource)lines.push('“'+f.textSource+'”'+(f.textSourceUrl?' ('+f.textSourceUrl+')':''));if(f.license)lines.push('Licensed under '+f.license+(f.licenseUrl?' ('+f.licenseUrl+')':''))}else{if(f.textSource)lines.push(f.textSource+(f.textSourceUrl?' ('+f.textSourceUrl+')':''));if(f.author)lines.push(f.author+(f.authorUrl?' ('+f.authorUrl+')':''))}return lines.join('\n')}
function writtenSyncInputs(f){var pairs={textSource:['writtenTextSourceField','writtenPublishedSourceField','writtenLicensedSourceField'],textSourceUrl:['writtenTextUrlField','writtenLicensedUrlField'],author:['writtenAuthorField'],authorUrl:['writtenAuthorUrlField'],rightsHolder:['writtenRightsField'],publisher:['writtenPublisherField'],year:['writtenYearField'],license:['writtenLicenseField'],licenseUrl:['writtenLicenseUrlField']};Object.keys(pairs).forEach(function(key){pairs[key].forEach(function(id){if($(id))$(id).value=f[key]||''})});$('writtenTypeField').value=f.format||'authorSource';var fmt=$('writtenTypeField').value;$('writtenAuthorComposer').hidden=fmt!=='authorSource';$('writtenPublishedComposer').hidden=fmt!=='published';$('writtenLicensedComposer').hidden=fmt!=='licensed';renderWrittenForm(f);setTimeout(refreshTokenInputs,0)}
function escapeAttr(value){return String(value==null?'':value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function renderWrittenForm(f){var fmt=f.format||'authorSource',html='';if(fmt==='published')html='<label>Text source<input data-written-key="textSource" value="'+escapeAttr(f.textSource||'')+'"></label><label>Author / Rights holder<input data-written-key="rightsHolder" value="'+escapeAttr(f.rightsHolder||'')+'"></label><label>Publisher<input data-written-key="publisher" value="'+escapeAttr(f.publisher||'')+'"></label><label>Year<input data-written-key="year" value="'+escapeAttr(f.year||'')+'"></label>';else if(fmt==='licensed')html='<label>Text source<input data-written-key="textSource" value="'+escapeAttr(f.textSource||'')+'"></label><label>Source URL<input data-written-key="textSourceUrl" value="'+escapeAttr(f.textSourceUrl||'')+'"></label><label>Licence<input data-written-key="license" value="'+escapeAttr(f.license||'')+'"></label><label>Licence URL<input data-written-key="licenseUrl" value="'+escapeAttr(f.licenseUrl||'')+'"></label>';else html='<label>Text source<input data-written-key="textSource" value="'+escapeAttr(f.textSource||'')+'"></label><label>Source URL<input data-written-key="textSourceUrl" value="'+escapeAttr(f.textSourceUrl||'')+'"></label><label>Author<input data-written-key="author" value="'+escapeAttr(f.author||'')+'"></label><label>Author URL<input data-written-key="authorUrl" value="'+escapeAttr(f.authorUrl||'')+'"></label>';$('writtenFormFields').innerHTML=html;Array.prototype.forEach.call($('writtenFormFields').querySelectorAll('[data-written-key]'),function(el){el.oninput=function(){updateWrittenField(el.dataset.writtenKey,el.value)}})}
function paintWrittenMode(){var composer=writtenEditorMode==='composer',button=$('writtenModeToggle');$('writtenComposerView').hidden=!composer;$('writtenFormView').hidden=composer;button.innerHTML=composer?I.squareChartGantt:I.squareList;paintModeToggle(button,composer)}
function updateWrittenField(key,value){var b=blocks.find(function(x){return x.id===selectedId});if(!b||b.type!=='written')return;b.fields[key]=value;writtenSyncInputs(b.fields);$('editorTitle').textContent=writtenSummaryFields(b.fields).title;dirty=true}
function openWrittenPeek(){var b=blocks.find(function(x){return x.id===selectedId});if(!b)return;$('audioPeekText').textContent=writtenPreviewText(b.fields);$('audioPeek').hidden=false}
var videoFieldMap={usage:['videoUsageField','videoFormUsage'],title:['videoTitleField','videoFormTitle'],titleLink:['videoTitleLinkField','videoFormTitleLink'],creator:['videoCreatorField','videoFormCreator'],creatorLink:['videoCreatorLinkField','videoFormCreatorLink'],source:['videoSourceField','videoFormSource'],license:['videoLicenseField','videoFormLicense'],licenseLink:['videoLicenseLinkField','videoFormLicenseLink'],modifications:['videoModificationsField','videoFormModifications']};
function videoPreviewText(fields){var f=fields||{},lines=[],asset=(f.usage==='adapted'?'Adapted from ':'')+(f.title?'“'+f.title+'”':'')+(f.titleLink?' ('+f.titleLink+')':''),attrib='';if(f.creator)attrib=f.creator;if(f.source)attrib+=(attrib?' via ':'')+f.source;if(attrib&&f.creatorLink)attrib+=' ('+f.creatorLink+')';if(asset)lines.push(asset);if(attrib)lines.push(attrib);if(f.license)lines.push('Licensed under '+f.license+(f.licenseLink?' ('+f.licenseLink+')':''));if(f.modifications)lines.push('Modifications: '+f.modifications);return lines.join('\n')}
function paintVideoMode(){var composer=videoEditorMode==='composer',button=$('videoModeToggle');$('videoComposerView').hidden=!composer;$('videoFormView').hidden=composer;button.innerHTML=composer?I.squareChartGantt:I.squareList;paintModeToggle(button,composer)}
function writeVideoViews(fields){Object.keys(videoFieldMap).forEach(function(key){videoFieldMap[key].forEach(function(id){if($(id))$(id).value=fields[key]||''})});$('videoUsageField').value=$('videoFormUsage').value=fields.usage||'original';$('videoUsagePrefix').textContent=fields.usage==='adapted'?'Adapted from ':'';var open=videoModificationsOpen[selectedId];if(typeof open!=='boolean')open=videoModificationsOpen[selectedId]=!!fields.modifications;$('videoModificationsArea').hidden=!open;$('videoFormModificationsArea').hidden=!open;$('videoAddModificationsBtn').hidden=open;$('videoFormAddModificationsBtn').hidden=open;setTimeout(refreshTokenInputs,0)}
function setVideoModificationsVisible(show){var block=blocks.find(function(item){return item.id===selectedId});if(!block||block.type!=='video')return;videoModificationsOpen[selectedId]=show;writeVideoViews(block.fields);if(show)(videoEditorMode==='composer'?$('videoModificationsField'):$('videoFormModifications')).focus()}
function updateVideoField(key,value){var block=blocks.find(function(item){return item.id===selectedId});if(!block||block.type!=='video')return;block.fields[key]=value;writeVideoViews(block.fields);$('editorTitle').textContent=block.fields.title||'Untitled Video';dirty=true}
function openVideoPeek(){var block=blocks.find(function(item){return item.id===selectedId});if(!block)return;$('audioPeekText').textContent=videoPreviewText(block.fields);$('audioPeek').hidden=false}
var imageFieldMap={description:['imageDescriptionField','imageFormDescription'],rightsHolder:['imageRightsField','imageFormRights']};
function imagePreviewText(fields){var f=fields||{};return(f.description||'')+(f.rightsHolder?' © '+f.rightsHolder:'')}
function paintImageMode(){var composer=imageEditorMode==='composer',button=$('imageModeToggle');$('imageComposerView').hidden=!composer;$('imageFormView').hidden=composer;button.innerHTML=composer?I.squareChartGantt:I.squareList;paintModeToggle(button,composer)}
function writeImageViews(fields){Object.keys(imageFieldMap).forEach(function(key){imageFieldMap[key].forEach(function(id){if($(id))$(id).value=fields[key]||''})});setTimeout(refreshTokenInputs,0)}
function updateImageField(key,value){var block=blocks.find(function(item){return item.id===selectedId});if(!block||block.type!=='image')return;block.fields[key]=value;writeImageViews(block.fields);$('editorTitle').textContent=block.fields.description||'Untitled Image';dirty=true}
function openImagePeek(){var block=blocks.find(function(item){return item.id===selectedId});if(!block)return;$('audioPeekText').textContent=imagePreviewText(block.fields);$('audioPeek').hidden=false}
var editorActionIds=['audioPresetBtn','audioModeToggle','audioPreviewBtn','imageModeToggle','imagePreviewBtn','videoModeToggle','videoPreviewBtn','writtenModeToggle','writtenPreviewBtn'],editorActionHomes={};
function captureEditorActionHomes(){editorActionIds.forEach(function(id){var el=$(id);if(el&&!editorActionHomes[id])editorActionHomes[id]=el.parentNode})}
function mountEditorActions(type){captureEditorActionHomes();editorActionIds.forEach(function(id){var el=$(id),home=editorActionHomes[id];if(el&&home&&el.parentNode!==home)home.appendChild(el)});var byType={audio:['audioPresetBtn','audioModeToggle','audioPreviewBtn'],image:['imageModeToggle','imagePreviewBtn'],video:['videoModeToggle','videoPreviewBtn'],written:['writtenModeToggle','writtenPreviewBtn']},dock=$('editorActionDock');dock.innerHTML='';(byType[type]||[]).forEach(function(id){dock.appendChild($(id))})}
var editorSession=null,textGroupSession=null,pendingLeaveView=null;
function editorSessionChanged(){if(!editorSession)return false;var block=blocks.find(function(item){return item.id===editorSession.id});return !!block&&JSON.stringify(block)!==editorSession.baseline}
function textGroupChanged(){if(!textGroupSession||!textGroupDraft)return false;return JSON.stringify(textGroupDraft)!==textGroupSession.baseline}
function leaveEditorScreen(){mountEditorActions(null);editorSession=null;pendingLeaveView=null;show('workspace');render()}
function finishEditor(){if(editorSession){if(editorSessionChanged())dirty=true;else dirty=editorSession.dirtyBefore}leaveEditorScreen()}
function requestLeaveEditor(){if(editorSessionChanged()){pendingLeaveView='editor';$('editDiscardMessage').textContent='Discard changes to this credit?';$('editDiscardDialog').showModal();return}finishEditor()}
function requestLeaveTextGroup(){if(textGroupChanged()){pendingLeaveView='textgroup';$('editDiscardMessage').textContent='Discard changes to this Text Group?';$('editDiscardDialog').showModal();return}closeTextGroup(false)}
$('editKeepEditing').onclick=function(){pendingLeaveView=null;$('editDiscardDialog').close()};
$('editDiscardConfirm').onclick=function(){var mode=pendingLeaveView;pendingLeaveView=null;$('editDiscardDialog').close();if(mode==='editor'){if(editorSession){var index=blocks.findIndex(function(item){return item.id===editorSession.id});if(index>=0)blocks[index]=JSON.parse(editorSession.baseline);dirty=editorSession.dirtyBefore}selectedId=null;leaveEditorScreen()}else if(mode==='textgroup'){closeTextGroup(false)}};
$('editDiscardDialog').addEventListener('cancel',function(){pendingLeaveView=null});
function edit(id){selectedId=id;var block=blocks.find(function(item){return item.id===id});if(block.type==='textGroup'){openTextGroup(block);return}editorSession={id:id,baseline:JSON.stringify(block),dirtyBefore:dirty};if(block.type==='written'){mountEditorActions('written');$('editorKind').textContent='WRITTEN WORK CREDIT';$('editorTitle').textContent=writtenSummaryFields(block.fields).title;setEditorTypeIcon('written');$('simpleFields').hidden=true;$('audioFields').hidden=true;$('imageFields').hidden=true;$('videoFields').hidden=true;$('writtenFields').hidden=false;writtenSyncInputs(block.fields);Array.prototype.forEach.call(document.querySelectorAll('#writtenFields .token-link-icon'),function(el){el.innerHTML=I.link});paintWrittenMode();show('editor');return}if(block.type==='video'){mountEditorActions('video');$('editorKind').textContent='VIDEO CREDIT';$('editorTitle').textContent=block.fields.title||'Untitled Video';setEditorTypeIcon('video');$('simpleFields').hidden=true;$('audioFields').hidden=true;$('imageFields').hidden=true;$('writtenFields').hidden=true;$('videoFields').hidden=false;writeVideoViews(block.fields);Array.prototype.forEach.call(document.querySelectorAll('#videoFields .token-link-icon'),function(el){el.innerHTML=I.link});paintVideoMode();show('editor');return}if(block.type==='image'){mountEditorActions('image');$('editorKind').textContent='IMAGE CREDIT';$('editorTitle').textContent=block.fields.description||'Untitled Image';setEditorTypeIcon('image');$('simpleFields').hidden=true;$('audioFields').hidden=true;$('videoFields').hidden=true;$('writtenFields').hidden=true;$('imageFields').hidden=false;writeImageViews(block.fields);Array.prototype.forEach.call(document.querySelectorAll('#imageFields .token-link-icon'),function(el){el.innerHTML=I.link});paintImageMode();show('editor');return}mountEditorActions('audio');$('editorKind').textContent='AUDIO CREDIT';$('editorTitle').textContent=block.fields.title||'Untitled Audio';setEditorTypeIcon('audio');$('simpleFields').hidden=true;$('imageFields').hidden=true;$('videoFields').hidden=true;$('writtenFields').hidden=true;$('audioFields').hidden=false;var fields=block.fields;fields.usage=fields.usage||(fields.extracted?'extracted':'original');$('audioUsageField').value=fields.usage;['title','titleLink','source','creator','creatorLink','license','licenseLink','modifications'].forEach(function(key){$(key+'Field').value=fields[key]||''});$('audioUsagePrefix').textContent=fields.usage==='extracted'?'Extracted from ':'';$('modificationsArea').hidden=!fields.modifications;writeAudioViews(fields);Array.prototype.forEach.call(document.querySelectorAll('.token-link-icon'),function(el){el.innerHTML=I.link});$('removeModificationsBtn').innerHTML=$('formRemoveModificationsBtn').innerHTML=I.x;paintAudioMode();show('editor');setTimeout(refreshTokenInputs,0)}
function updateEditorFrom(key,value){var block=blocks.find(function(item){return item.id===selectedId});if(!block||block.type!=='audio')return;var fields=block.fields;fields[key]=value;if(key==='usage')fields.extracted=value==='extracted';writeAudioViews(fields);$('editorTitle').textContent=fields.title||'Untitled Audio';dirty=true}
function updateEditor(){var block=blocks.find(function(item){return item.id===selectedId});if(!block||block.type!=='audio')return;var fields=block.fields;fields.usage=$('audioUsageField').value;fields.extracted=fields.usage==='extracted';['title','titleLink','source','creator','creatorLink','license','licenseLink','modifications'].forEach(function(key){fields[key]=$(key+'Field').value});writeAudioViews(fields);$('editorTitle').textContent=fields.title||'Untitled Audio';dirty=true}
function openTextGroup(group){textGroupId=group.id;textGroupDraft=JSON.parse(JSON.stringify(group));textGroupSession={id:group.id,baseline:JSON.stringify(group),dirtyBefore:dirty};textExpandedId=null;$('textGroupTitle').textContent=groupTitle(textGroupDraft);$('textGroupTypeIcon').innerHTML=I.textGroup;$('textGroupBackBtn').innerHTML=I.back;renderTextItems();show('textGroup')}
function closeTextGroup(commit){closeTextDelete();var changed=textGroupChanged();if(commit&&changed){var index=blocks.findIndex(function(block){return block.id===textGroupId});if(index>=0){blocks[index]=textGroupDraft;doc.blocks=blocks;dirty=true}}else if(textGroupSession){dirty=textGroupSession.dirtyBefore}textGroupId=null;textGroupDraft=null;textGroupSession=null;textExpandedId=null;textDragId=null;removeTextPlaceholder();show('workspace');render()}
function removeTextPlaceholder(){if(textPlaceholder&&textPlaceholder.parentNode)textPlaceholder.parentNode.removeChild(textPlaceholder);textPlaceholder=null;textDropIndex=null}
function reorderTextItems(sourceId,destination){var list=textGroupDraft.items,from=list.findIndex(function(item){return item.id===sourceId});if(from<0||destination===null||destination<0||destination>list.length)return false;var item=list.splice(from,1)[0];if(from<destination)destination--;if(destination<0)destination=0;if(destination>list.length)destination=list.length;list.splice(destination,0,item);return true}
function commitTextDrop(ev){if(ev){ev.preventDefault();ev.stopPropagation()}var source=textDragId;if(ev&&ev.dataTransfer){var transferred=Number(ev.dataTransfer.getData('text/plain'));if(transferred)source=transferred}if(reorderTextItems(source,textDropIndex)){}textDragId=null;removeTextPlaceholder();renderTextItems()}
function insertTextPlaceholder(card,after,index){if(textPlaceholder&&textDropIndex===index&&textPlaceholder.parentNode===card.parentNode)return;removeTextPlaceholder();textPlaceholder=document.createElement('div');textPlaceholder.className='text-item-placeholder';textPlaceholder.textContent='Drop here';textDropIndex=index;textPlaceholder.setAttribute('data-drop-index',String(index));textPlaceholder.ondragenter=function(ev){ev.preventDefault();ev.stopPropagation()};textPlaceholder.ondragover=function(ev){ev.preventDefault();ev.stopPropagation();if(ev.dataTransfer)ev.dataTransfer.dropEffect='move'};textPlaceholder.ondrop=commitTextDrop;card.parentNode.insertBefore(textPlaceholder,after?card.nextSibling:card)}
function appendTextEndPlaceholder(list){var items=textGroupDraft.items||[];if(textPlaceholder&&textDropIndex===items.length&&textPlaceholder.parentNode===list)return;removeTextPlaceholder();textPlaceholder=document.createElement('div');textPlaceholder.className='text-item-placeholder';textPlaceholder.textContent='Drop here';textDropIndex=items.length;textPlaceholder.ondragover=function(ev){ev.preventDefault();ev.stopPropagation()};textPlaceholder.ondrop=commitTextDrop;list.appendChild(textPlaceholder)}
function closeTextDelete(){pendingTextDelete=null;$('textDeleteOverlay').hidden=true;if(textDeleteReturnFocus&&document.documentElement.contains(textDeleteReturnFocus))textDeleteReturnFocus.focus();textDeleteReturnFocus=null}function requestTextDelete(item,button){var preview=String(item.text||'New text').replace(/\r|\n/g,' ').replace(/^\s+|\s+$/g,'');pendingTextDelete={itemId:item.id,preview:preview};textDeleteReturnFocus=button||null;$('textDeleteMessage').textContent='“'+(preview.length>80?preview.substring(0,77)+'...':preview)+'”';$('textDeleteOverlay').hidden=false;$('textDeleteCancel').focus()}function confirmTextDelete(){if(!pendingTextDelete||!textGroupDraft)return;var idx=-1,targetId=pendingTextDelete.itemId;for(var i=0;i<textGroupDraft.items.length;i++){if(textGroupDraft.items[i].id===targetId){idx=i;break}}pendingTextDelete=null;$('textDeleteOverlay').hidden=true;textDeleteReturnFocus=null;if(idx>=0){textGroupDraft.items.splice(idx,1);if(textExpandedId===targetId)textExpandedId=null;dirty=true;renderTextItems()}}function addTextAt(index){var item=newTextItem('body','');index=Math.max(0,Math.min(index,textGroupDraft.items.length));textGroupDraft.items.splice(index,0,item);textExpandedId=null;dirty=true;renderTextItems()}function makeTextInsertZone(index){var z=document.createElement('div'),b=document.createElement('button');z.className='insert-zone text-insert-zone';b.type='button';b.className='insert-add';b.innerHTML=I.plus;b.onclick=function(e){e.preventDefault();e.stopPropagation();addTextAt(index)};z.appendChild(b);return z}
function renderTextItems(){var list=$('textItemList'),items=textGroupDraft.items||[];list.innerHTML='';list.ondragenter=function(ev){if(ev.target===list){ev.preventDefault();appendTextEndPlaceholder(list)}};list.ondragover=function(ev){if(ev.target===list){ev.preventDefault();appendTextEndPlaceholder(list)}};list.ondrop=function(ev){if(ev.target===list)commitTextDrop(ev)};items.forEach(function(item,index){var card=document.createElement('div');card.className='text-item';card.dataset.id=item.id;card.draggable=true;card.ondragstart=function(ev){document.body.classList.add('text-drag-active');textDragId=item.id;ev.dataTransfer.setData('text/plain',String(item.id));ev.dataTransfer.effectAllowed='move';setCardDragPreview(ev,card,'text');setTimeout(function(){card.classList.add('drag-source','drag-lift')},0)};card.ondragover=function(ev){ev.preventDefault();if(textDragId===item.id)return;var rect=card.getBoundingClientRect(),after=ev.clientY>rect.top+rect.height/2;insertTextPlaceholder(card,after,after?index+1:index)};card.ondrop=function(ev){if(textDropIndex===null)textDropIndex=index;commitTextDrop(ev)};card.ondragend=function(){document.body.classList.remove('text-drag-active');textDragId=null;removeTextPlaceholder();card.classList.remove('drag-source','drag-lift')};var head=document.createElement('div');head.className='text-item-head';head.innerHTML='<span class="grip">'+I.grip+'</span><span class="text-item-icon">'+glyph(item.subtype)+'</span><span class="text-item-main"><span class="text-item-title"></span><span class="text-item-sub"></span></span><span class="text-item-actions"><button type="button" class="text-item-action duplicate" title="Duplicate text">'+I.copy+'</button><button type="button" class="text-item-action delete" title="Delete text">'+I.trash+'</button><button type="button" class="text-item-chevron" title="Expand text item">'+(textExpandedId===item.id?I.chevronUp:I.chevronDown)+'</button></span>';head.querySelector('.text-item-title').textContent=String(item.text||'').split(/\r|\n/)[0]||'New text';head.querySelector('.text-item-sub').textContent=subtypeLabel(item.subtype);function toggleItem(ev){if(ev){ev.preventDefault();ev.stopPropagation()}textExpandedId=textExpandedId===item.id?null:item.id;renderTextItems()}head.tabIndex=0;head.setAttribute('role','button');head.setAttribute('aria-expanded',textExpandedId===item.id?'true':'false');head.onclick=function(ev){if(ev.target.closest&&ev.target.closest('.text-item-action,.grip'))return;toggleItem(ev)};head.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){toggleItem(ev)}};head.querySelector('.text-item-chevron').onclick=toggleItem;head.querySelector('.duplicate').onclick=function(ev){ev.stopPropagation();var cp=JSON.parse(JSON.stringify(item));cp.id=nextId++;items.splice(index+1,0,cp);textExpandedId=cp.id;renderTextItems();animateCardById(cp.id,'.text-item')};head.querySelector('.delete').onclick=function(ev){ev.preventDefault();ev.stopPropagation();requestTextDelete(item,ev.currentTarget)};card.appendChild(head);var body=document.createElement('div');body.className='text-item-body';body.hidden=textExpandedId!==item.id;if(!body.hidden){body.innerHTML='<label>Type<select class="text-subtype"><option value="copyright">Copyright</option><option value="header">Header</option><option value="subheader">Subheader</option><option value="body">Body Text</option></select></label><label class="text-editor-label">Text<div class="text-editor-shell"><div class="text-format-toolbar"><label class="weight-control"><span>Weight</span><select class="weight-select" aria-label="Font weight"><option value="light">Light</option><option value="regular">Regular</option><option value="medium">Medium</option></select></label></div><textarea class="text-value" rows="7"></textarea></div></label><div class="inline-actions"><button type="button" class="secondary text-item-close">Close</button></div>';var subtype=body.querySelector('.text-subtype'),value=body.querySelector('.text-value'),weightSelect=body.querySelector('.weight-select'),formatting=ensureTextFormatting(item);subtype.value=item.subtype;value.value=item.text||'';weightSelect.value=formatting.weight;weightSelect.onchange=function(ev){ev.stopPropagation();formatting.weight=weightSelect.value;dirty=true};subtype.onchange=function(){item.subtype=subtype.value;item.formatting=defaultTextFormatting(item.subtype);renderTextItems()};value.oninput=function(){item.text=value.value;head.querySelector('.text-item-title').textContent=value.value.split(/\r|\n/)[0]||'New text';$('textGroupTitle').textContent=groupTitle(textGroupDraft)};body.querySelector('.text-item-close').onclick=function(ev){ev.preventDefault();ev.stopPropagation();textExpandedId=null;renderTextItems()}}card.appendChild(body);list.appendChild(card);if(index<items.length-1)list.appendChild(makeTextInsertZone(index+1))});$('textGroupSummary').textContent=items.length+(items.length===1?' text item':' text items')}
function normalize(x){return String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,'')}function fillFonts(a,q,sym){['primaryFont','quoteFont','symbolFont'].forEach(function(id){var el=$(id),auto=id==='symbolFont';el.innerHTML=auto?'<option value="">Auto</option>':'';fonts.forEach(function(f){var o=document.createElement('option');o.value=f.postScriptName;o.textContent=f.displayName;el.appendChild(o)})});function choose(id,value,fam,style){var el=$(id),best=-1;for(var i=0;i<el.options.length;i++){var f=fonts[id==='symbolFont'?i-1:i]||{},test=normalize(el.options[i].textContent);if(value&&normalize(el.options[i].value)===normalize(value)){best=i;break}if(best<0&&test.indexOf(normalize(fam))>=0&&test.indexOf(normalize(style))>=0)best=i}if(best<0&&el.options.length)best=0;el.selectedIndex=best}choose('primaryFont',a,'Google Sans Flex','Light');choose('quoteFont',q,'Google Sans Flex','Light');choose('symbolFont',sym,'Arial','Regular')}
function openSettings(isNew){$('settingsTitle').textContent=isNew?'New Credits':'Edit Credit Settings';$('settingsSave').textContent=isNew?'Create':'Save Changes';var b=doc.build;$('compName').value=b.name;$('formatPreset').value=b.width+','+b.height;$('compFps').value=String(b.fps);$('compMode').value=b.mode;$('compDuration').value=b.duration;fillFonts(doc.primaryFont,doc.quoteFont,doc.symbolFont);$('settingsDialog').dataset.newDoc=isNew?'1':'0';$('settingsDialog').showModal()}function saveSettings(){var d=$('formatPreset').value.split(',');doc.build={name:$('compName').value.trim()||'Credits_01',width:+d[0],height:+d[1],fps:+$('compFps').value,mode:$('compMode').value,duration:Math.max(1,+$('compDuration').value||5)};doc.primaryFont=$('primaryFont').value;doc.quoteFont=$('quoteFont').value;doc.symbolFont=$('symbolFont').value;doc.blocks=blocks;var wasNewDoc=$('settingsDialog').dataset.newDoc==='1';if(wasNewDoc){blocks=defaultBlocks();doc.blocks=blocks;managed=false;managedCompId=null}dirty=true;$('settingsDialog').close();show('workspace');render();if(wasNewDoc)flashDocHeader()}
function setManagedState(isManaged,id){managed=!!isManaged;managedCompId=managed?Number(id)||null:null;summary()}
function checkManagedState(callback){if(!managed||!managedCompId){callback&&callback(false);return}host('CSB_getManagedState('+Number(managedCompId)+')',function(raw){try{var state=parse(raw);if(!state.exists||!state.managed){setManagedState(false,null);callback&&callback(false)}else{managed=true;managedCompId=state.id;summary();callback&&callback(true)}}catch(e){setManagedState(false,null);callback&&callback(false)}})}
function bundledFontPath(){var path=require('path'),raw=decodeURIComponent(document.location.pathname||'');if(process.platform==='win32'&&/^\/[A-Za-z]:/.test(raw))raw=raw.substring(1);return path.join(path.dirname(raw),'assets','fonts','GoogleSansFlex-VariableFont_ROND,opsz,slnt,wdth,wght.ttf')}function launchBundledFont(revealOnly){try{var cp=require('child_process'),path=require('path'),font=bundledFontPath();if(process.platform==='win32'){if(revealOnly)cp.execFile('explorer.exe',['/select,',path.win32.normalize(font)]);else cp.execFile('cmd.exe',['/d','/s','/c','start','',path.win32.normalize(font)])}else if(process.platform==='darwin'){cp.execFile('/usr/bin/open',revealOnly?['-R',font]:[font])}else throw new Error('Automatic font installation is supported on Windows and macOS only.')}catch(e){fail(e)}}function openBundledFontFolder(){launchBundledFont(true)}function installBundledFont(){launchBundledFont(false);setTimeout(function(){requiredFontMessage.textContent='Complete the system font installation, then restart After Effects before building or updating credits.'},250)}function showRequiredFontDialog(message){requiredFontMessage.textContent='Credit Screen Builder requires Google Sans Flex. The font is included with the extension. Would you like to install it now?';requiredFontDialog.showModal()}function performBuildOrUpdate(doUpdate){doc.blocks=blocks;$('primaryBtn').disabled=true;var payload=encodedPayload(doc);var code=doUpdate?"CSB_update('"+payload+"',"+Number(managedCompId)+")":"CSB_build('"+payload+"')";host(code,function(raw){$('primaryBtn').disabled=false;try{var result=parse(raw);setManagedState(true,result.id);dirty=false;hideError()}catch(e){if(String(e.message||e).indexOf('Google Sans Flex is required')===0)showRequiredFontDialog(e.message);else fail(e)}})}
function submit(){if(managed&&managedCompId){checkManagedState(function(exists){performBuildOrUpdate(exists)})}else performBuildOrUpdate(false)}
function applyLoadedCredit(data){doc=data.document;if(doc.schema!==5)throw new Error('This build requires a schema 5 Credit Screen Builder composition.');if(!doc.build)doc.build={};doc.build.name=String(data.name||doc.build.name||'Credit Screen Builder');blocks=doc.blocks||[];blocks.forEach(function(block){if(block.type==='textGroup')(block.items||[]).forEach(function(item){ensureTextFormatting(item)})});nextId=blocks.reduce(function(max,block){var value=Math.max(max,block.id||0);if(block.type==='textGroup')(block.items||[]).forEach(function(item){value=Math.max(value,item.id||0)});return value},0)+1;managed=true;managedCompId=Number(data.id)||null;dirty=false;hideError();var lc=$('loadCreditDialog');if(lc&&lc.open)lc.close();show('workspace');render();flashDocHeader()}
function performLoadSelected(){host('CSB_loadSelected()',function(raw){try{applyLoadedCredit(parse(raw))}catch(e){fail(e)}})}
function performLoadComp(id){host('CSB_loadComp('+Number(id)+')',function(raw){try{applyLoadedCredit(parse(raw))}catch(e){fail(e)}})}function beginNewCredits(){doc=baseDoc();blocks=[];nextId=1;selectedId=null;managed=false;managedCompId=null;dirty=false;hideError();openSettings(true)}
function requestNewCredits(){if(dirty&&doc){$('newDiscardMessage').textContent='You have unsaved changes to '+String(doc.build&&doc.build.name||'this credit document')+'. Creating new credits will discard them.';$('newDiscardDialog').showModal();return}beginNewCredits()}
var loadCreditComps=[],pendingLoadCompId=null;
function loadCreditSubtitle(c){var n=Number(c.blocks)||0;return n+(n===1?' block':' blocks')+' · '+(Number(c.width)||1920)+'×'+(Number(c.height)||1080)+' · '+(Number(c.fps)||25)+' fps'}
function selectLoadCreditRow(id){pendingLoadCompId=id===null?null:Number(id);$('loadCreditConfirm').disabled=pendingLoadCompId===null;Array.prototype.forEach.call(document.querySelectorAll('#loadCreditList .load-credit-item'),function(b){var on=pendingLoadCompId!==null&&b.getAttribute('data-id')===String(pendingLoadCompId);b.classList.toggle('selected',on);b.setAttribute('aria-pressed',on?'true':'false')})}
function cancelLoadCredit(){pendingLoadCompId=null;$('loadCreditDialog').close()}
function closeLoadCreditDialog(){$('loadCreditDialog').close()}
function confirmLoadCredit(){if(pendingLoadCompId===null)return;var chosen=null;loadCreditComps.forEach(function(c){if(Number(c.id)===Number(pendingLoadCompId))chosen=c});var targetName=chosen?chosen.name:'the selected composition';if(dirty&&doc){$('loadDiscardMessage').textContent='You have unsaved changes to '+String(doc.build&&doc.build.name||'this credit document')+'. Loading '+targetName+' will discard them.';$('loadDiscardConfirm').textContent='Discard & Load';$('loadDiscardDialog').showModal();return}var id=Number(pendingLoadCompId);pendingLoadCompId=null;closeLoadCreditDialog();performLoadComp(id)}
function openLoadCreditDialog(comps){loadCreditComps=comps||[];pendingLoadCompId=null;var list=$('loadCreditList'),empty=$('loadCreditEmpty');list.innerHTML='';$('loadCreditConfirm').disabled=true;$('loadCreditCount').textContent=loadCreditComps.length?' · '+loadCreditComps.length+(loadCreditComps.length===1?' composition':' compositions'):'';if(!loadCreditComps.length){list.hidden=true;empty.hidden=false;$('loadCreditDialog').showModal();return}list.hidden=false;empty.hidden=true;loadCreditComps.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='picker load-credit-item';b.setAttribute('data-id',String(c.id));b.setAttribute('aria-pressed','false');var copy=document.createElement('span');copy.className='picker-copy';var name=document.createElement('strong');name.textContent=c.name;var sub=document.createElement('small');sub.textContent=loadCreditSubtitle(c);copy.appendChild(name);copy.appendChild(sub);b.appendChild(copy);if(managed&&managedCompId===Number(c.id)){var badge=document.createElement('span');badge.className='load-credit-badge';badge.textContent='Loaded';b.appendChild(badge)}b.onclick=function(){selectLoadCreditRow(Number(c.id))};b.ondblclick=function(){selectLoadCreditRow(Number(c.id));confirmLoadCredit()};list.appendChild(b)});$('loadCreditDialog').showModal()}
$('loadCreditCancel').onclick=cancelLoadCredit;
$('loadCreditConfirm').onclick=confirmLoadCredit;
$('loadCreditDialog').addEventListener('cancel',function(){pendingLoadCompId=null});
function requestLoadSelected(){host('CSB_listCreditComps()',function(raw){try{var data=parse(raw),comps=data.comps||[],activeId=(data.activeId===undefined?null:data.activeId);if(activeId!==null){var alreadyLoaded=managed&&Number(managedCompId)===Number(activeId);if(!alreadyLoaded){if(dirty&&doc){$('loadDiscardMessage').textContent='You have unsaved changes to '+String(doc.build&&doc.build.name||'this credit document')+'. Loading another composition will discard them.';$('loadDiscardConfirm').textContent='Discard & Load Selected';pendingLoadCompId=null;$('loadDiscardDialog').showModal();return}performLoadSelected();return}}openLoadCreditDialog(comps)}catch(e){fail(e)}})}
function selectManagedComposition(){if(!managed||!managedCompId)return;host('CSB_selectManagedComp('+Number(managedCompId)+')',function(raw){try{parse(raw);hideError()}catch(e){fail(e)}})}
function validatePortableDocument(value){if(!value||typeof value!=='object')throw new Error('The selected file does not contain a Credit Screen Builder document.');if(value.app!=='Credit Screen Builder')throw new Error('This JSON file was not created by Credit Screen Builder.');if(value.schema!==5)throw new Error('Unsupported Credit Screen Builder schema. B0118 requires schema 5.');if(!value.build||!Array.isArray(value.blocks))throw new Error('The JSON document is missing build settings or blocks.');var ids={},max=0;value.blocks.forEach(function(block){if(!block||typeof block.id!=='number'||ids[block.id])throw new Error('The JSON document contains a missing or duplicate block ID.');ids[block.id]=true;max=Math.max(max,block.id);if(block.type==='textGroup'){if(!Array.isArray(block.items))throw new Error('A Text Group has no item list.');block.items.forEach(function(item){if(!item||typeof item.id!=='number'||ids[item.id])throw new Error('The JSON document contains a missing or duplicate text-item ID.');ids[item.id]=true;max=Math.max(max,item.id);if(['copyright','header','subheader','body'].indexOf(item.subtype)<0)throw new Error('A Text Group contains an unsupported subtype.');if(typeof item.text!=='string')throw new Error('A text item has invalid text.');if(item.formatting!==undefined&&(!item.formatting||typeof item.formatting!=='object'||(item.formatting.bold!==undefined&&typeof item.formatting.bold!=='boolean')||(item.formatting.weight!==undefined&&['light','regular','medium'].indexOf(item.formatting.weight)<0)))throw new Error('A text item has invalid formatting.')})}else if(block.type==='audio'||block.type==='image'||block.type==='video'||block.type==='written'){if(!block.fields||typeof block.fields!=='object')throw new Error('A credit block is missing its fields.')}else throw new Error('The JSON document contains an unsupported block type.')});return max+1}
function saveJson(){try{if(!window.cep||!window.cep.fs)throw new Error('CEP file services are unavailable.');doc.blocks=blocks;var result=window.cep.fs.showSaveDialogEx('Save Credit Screen Builder JSON','',['json'],(doc.build.name||'Credits_01')+'.json','JSON files','Save','File name:');if(!result||result.err||!result.data)return;var path=String(result.data),write=window.cep.fs.writeFile(path,JSON.stringify(doc,null,2),window.cep.encoding.UTF8);if(write.err)throw new Error('Could not save JSON. CEP error '+write.err+'.')}catch(e){fail(e)}}
function loadJson(){try{if(!window.cep||!window.cep.fs)throw new Error('CEP file services are unavailable.');var result=window.cep.fs.showOpenDialogEx(false,false,'Load Credit Screen Builder JSON','',['json'],'JSON files','Load');if(!result||result.err||!result.data||!result.data.length)return;var read=window.cep.fs.readFile(result.data[0],window.cep.encoding.UTF8);if(read.err)throw new Error('Could not read JSON. CEP error '+read.err+'.');var incoming=JSON.parse(read.data),newNextId=validatePortableDocument(incoming);incoming.blocks.forEach(function(block){if(block.type==='textGroup')(block.items||[]).forEach(function(item){ensureTextFormatting(item)})});var wasManaged=managed,keptCompId=managedCompId,keptName=doc&&doc.build?doc.build.name:null;doc=incoming;if(wasManaged&&keptName)doc.build.name=keptName;blocks=doc.blocks;nextId=newNextId;managed=wasManaged;managedCompId=wasManaged?keptCompId:null;dirty=true;show('workspace');render();flashDocHeader()}catch(e){fail(e)}}
function loadFonts(){host('CSB_ping()',function(pingRaw){try{parse(pingRaw)}catch(e){fail(e);return}host('CSB_getFonts()',function(raw){try{fonts=parse(raw).fonts||[]}catch(e){fonts=[];fail(e)}if(!fonts.length){fonts=[{displayName:'Arial Regular',familyName:'Arial',styleName:'Regular',postScriptName:'ArialMT'}]}})})}
$('settingsBtn').innerHTML=I.pencil;$('loadAlertIcon').innerHTML=$('newAlertIcon').innerHTML=$('editDiscardIcon').innerHTML=I.alert;$('advancedBtn').innerHTML=I.settings2;$('docMenuBtn').innerHTML=I.moreHorizontal;$('appearanceClose').innerHTML=$('updatesClose').innerHTML=$('updateReadyClose').innerHTML=$('updateFailedClose').innerHTML=I.x;$('editorBackBtn').innerHTML=$('textGroupBackBtn').innerHTML=I.back;$('settingsClose').innerHTML=$('addClose').innerHTML=$('errorClose').innerHTML=I.x;$('videoRemoveModificationsBtn').innerHTML=$('videoFormRemoveModificationsBtn').innerHTML=I.x;$('addBack').innerHTML=I.back;$('alertIcon').innerHTML=I.alert;$('audioPreviewBtn').innerHTML=I.eye;$('audioPresetBtn').innerHTML=$('textPresetBtn').innerHTML=I.bookmark;$('editorPresetClose').innerHTML=I.x;Array.prototype.forEach.call(document.querySelectorAll('[data-picker-icon]'),function(el){var kind=el.getAttribute('data-picker-icon'),family=(kind==='textGroup'||kind==='copyright'||kind==='h1'||kind==='h2'||kind==='body')?'type-text-neutral':(kind==='audio'?'type-audio':(kind==='image'?'type-image':(kind==='video'?'type-video':(kind==='written'?'type-written':'type-credit'))));el.innerHTML=glyph(kind);el.classList.add(family)});Array.prototype.forEach.call(document.querySelectorAll('[data-preset$="-new"]'),function(btn){var p=btn.dataset.preset,f=p.indexOf('text-')===0?'type-text-neutral':p.indexOf('audio-')===0?'type-audio':p.indexOf('image-')===0?'type-image':p.indexOf('video-')===0?'type-video':'type-written';btn.classList.add('new-family');var s=btn.querySelector('.picker-symbol');if(s)s.classList.add(f)});$('newSplash').onclick=beginNewCredits;$('loadSplash').onclick=requestLoadSelected;$('settingsBtn').onclick=function(){openSettings(false)};Array.prototype.forEach.call(document.querySelectorAll('#scrollBar .scroll-mode'),function(btn){btn.onclick=function(){setScrollMode(btn.getAttribute('data-scroll-mode'))}});$('scrollDurationDown').onclick=function(){stepScrollDuration(-1)};$('scrollDurationUp').onclick=function(){stepScrollDuration(1)};$('compSelectBtn').onclick=selectManagedComposition;$('loadKeepEditing').onclick=function(){$('loadDiscardDialog').close()};$('loadDiscardConfirm').onclick=function(){$('loadDiscardDialog').close();var loadId=pendingLoadCompId;pendingLoadCompId=null;if(loadId!==null){var lcd=$('loadCreditDialog');if(lcd&&lcd.open)lcd.close();performLoadComp(Number(loadId))}else performLoadSelected()};$('addBtn').innerHTML=I.plus;$('addBtn').onclick=function(){openAddAt(blocks.length)};function installPeekHold(buttonId,openFn){var button=$(buttonId),active=false;function begin(ev){if(ev){if(ev.type==='keydown'&&ev.repeat)return;ev.preventDefault()}closeAudioPeek();openFn();active=true}function end(){if(!active)return;active=false;closeAudioPeek()}button.onclick=function(ev){ev.preventDefault()};button.onmousedown=begin;button.onmouseup=end;button.onmouseleave=end;button.onpointerdown=begin;button.onpointerup=end;button.onpointercancel=end;button.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' ')begin(ev);else if(ev.key==='Escape')end()};button.onkeyup=function(ev){if(ev.key==='Enter'||ev.key===' ')end()};return end}var closeAudioHold=installPeekHold('audioPreviewBtn',openAudioPeek),closeImageHold=installPeekHold('imagePreviewBtn',openImagePeek),closeVideoHold=installPeekHold('videoPreviewBtn',openVideoPeek),closeWrittenHold=installPeekHold('writtenPreviewBtn',openWrittenPeek);function closeAllPeeks(){closeAudioHold();closeImageHold();closeVideoHold();closeWrittenHold();closeAudioPeek()}document.addEventListener('mouseup',closeAllPeeks,true);document.addEventListener('pointerup',closeAllPeeks,true);document.addEventListener('pointercancel',closeAllPeeks,true);window.addEventListener('blur',closeAllPeeks);document.addEventListener('visibilitychange',function(){if(document.hidden)closeAllPeeks()});document.addEventListener('keydown',function(ev){if(ev.key==='Escape')closeAllPeeks()});
document.addEventListener('click',function(ev){var target=ev.target&&ev.target.closest?ev.target.closest('#editorBackBtn,#editorDoneBtn,#audioPresetBtn,#textPresetBtn,#audioModeToggle,#imageModeToggle,#videoModeToggle,#writtenModeToggle'):null;if(target)closeAllPeeks()},true);
Array.prototype.forEach.call(document.querySelectorAll('[data-category]'),function(b){b.onclick=function(){showAddLevel(b.dataset.category==='textGroup'?'text':b.dataset.category==='image'?'image':b.dataset.category==='video'?'video':b.dataset.category==='written'?'written':'audio')}});Array.prototype.forEach.call(document.querySelectorAll('[data-preset]'),function(b){b.onclick=function(){var block=blockFromPreset(b.dataset.preset);insertNewBlock(block)}});$('addBack').onclick=function(){showAddLevel('root')};$('addClose').onclick=function(){pendingInsertIndex=null;$('addDialog').close()};$('addDialog').addEventListener('cancel',function(){pendingInsertIndex=null});$('editorForm').oninput=updateEditor;$('editorBackBtn').onclick=requestLeaveEditor;$('editorDoneBtn').onclick=finishEditor;$('primaryBtn').onclick=submit;requiredFontCancel.onclick=function(){requiredFontDialog.close()};requiredFontInstall.onclick=installBundledFont;$('newKeepEditing').onclick=function(){$('newDiscardDialog').close()};$('newDiscardConfirm').onclick=function(){$('newDiscardDialog').close();beginNewCredits()};$('keepEditing').onclick=function(){$('discardDialog').close()};$('discardChanges').onclick=function(){$('discardDialog').close();doc=null;blocks=[];dirty=false;managed=false;managedCompId=null;hideError();show('splash')};$('settingsCancel').onclick=$('settingsClose').onclick=function(){$('settingsDialog').close()};$('settingsSave').onclick=saveSettings;$('textDeleteCancel').onclick=closeTextDelete;$('textDeleteConfirm').onclick=confirmTextDelete;document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!$('textDeleteOverlay').hidden){ev.preventDefault();ev.stopPropagation();closeTextDelete()}});$('deleteCancel').onclick=function(){$('deleteDialog').close()};$('deleteConfirm').onclick=function(){blocks=blocks.filter(function(b){return b.id!==pendingDelete});dirty=true;$('deleteDialog').close();render()};$('textGroupBackBtn').onclick=requestLeaveTextGroup;$('textGroupDone').onclick=function(){closeTextGroup(true)};$('addTextBtn').innerHTML=I.plus;$('addTextBtn').onclick=function(){addTextAt(textGroupDraft.items.length)};$('advancedBtn').onclick=function(ev){ev.stopPropagation();if(settingsMenuOpen){closeSettingsMenu(false);return}closeDocMenu(false);setSettingsMenu(true,false)};$('settingsMenuAppearance').onclick=function(ev){ev.stopPropagation();closeSettingsMenu(false);openAppearanceDialog()};$('settingsMenuUpdates').onclick=function(ev){ev.stopPropagation();closeSettingsMenu(false);openUpdatesDialog()};$('appearanceClose').onclick=$('appearanceDone').onclick=function(){$('appearanceDialog').close()};$('updatesClose').onclick=function(){if(updateDownloading)return;$('updatesDialog').close()};$('themeSelect').onchange=function(){csbApplyTheme($('themeSelect').value,true)};$('docMenuBtn').onclick=function(ev){ev.stopPropagation();setDocMenu(!docMenuOpen,false)};$('menuNewCreditBtn').onclick=function(ev){ev.stopPropagation();closeDocMenu(false);requestNewCredits()};$('menuLoadCreditBtn').onclick=function(ev){ev.stopPropagation();closeDocMenu(false);requestLoadSelected()};$('menuSaveJsonBtn').onclick=function(ev){ev.stopPropagation();closeDocMenu(false);saveJson()};$('menuLoadJsonBtn').onclick=function(ev){ev.stopPropagation();closeDocMenu(false);loadJson()};document.addEventListener('click',function(ev){if(docMenuOpen&&!(ev.target&&ev.target.closest&&ev.target.closest('#docMenu,#docMenuBtn')))closeDocMenu(false);if(settingsMenuOpen&&!(ev.target&&ev.target.closest&&ev.target.closest('#settingsMenu,#advancedBtn')))closeSettingsMenu(false)});document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&docMenuOpen){ev.preventDefault();closeDocMenu(true);return}if(!settingsMenuOpen)return;if(ev.key==='Escape'){ev.preventDefault();closeSettingsMenu(true);return}if(ev.key==='ArrowDown'||ev.key==='ArrowUp'||ev.key==='Home'||ev.key==='End'){var sm=$('settingsMenu'),items=sm?Array.prototype.slice.call(sm.querySelectorAll('.menu-item')):[];if(!items.length)return;var idx=items.indexOf(document.activeElement);if(ev.key==='ArrowDown'){ev.preventDefault();items[(idx+1)%items.length].focus()}else if(ev.key==='ArrowUp'){ev.preventDefault();items[idx<=0?items.length-1:idx-1].focus()}else if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#settingsMenu')){ev.preventDefault();items[ev.key==='Home'?0:items.length-1].focus()}}});$('updateNotesBtn').onclick=openUpdateNotes;$('installUpdateBtn').onclick=startUpdateDownload;$('installUpdateBtn').hidden=true;$('updateAction').onclick=startUpdateDownload;$('updateDismiss').innerHTML=I.x;$('updateDismiss').onclick=function(){if(updateDownloading||!updateManifest)return;updateDismissed=normalizeUpdateVersion(updateManifest.version);try{window.localStorage.setItem(CSB_UPDATE_DISMISS_KEY,updateDismissed)}catch(e){}renderUpdateBar()};
$('updatesDialog').addEventListener('cancel',function(ev){if(updateDownloading)ev.preventDefault()});
$('updateReadyClose').onclick=$('updateFailedClose').onclick=$('updateFailedDismiss').onclick=function(){var d=this.closest('dialog');if(d)d.close()};
$('updateReadyRelease').onclick=$('updateFailedRelease').onclick=function(){var d=this.closest('dialog');openUpdateReleasePage();if(d)d.close()};
$('updateReadyReveal').onclick=function(){var r=updateDownload;if(!r||!r.path)return;if(!updateFileExists(r.path)){updateMissingReadyDownload();return}try{var p=updateBridge().revealFile(r.path);if(p&&p.catch)p.catch(function(err){showToast(updateErrorText(err),'error')})}catch(err){showToast(updateErrorText(err),'error')}};
$('updateReadyOpen').onclick=function(){var r=updateDownload;if(!r||!r.path)return;if(!updateFileExists(r.path)){updateMissingReadyDownload();return}try{Promise.resolve(updateBridge().openFile(r.path)).then(function(){$('updateReadyDialog').close();showToast('Installer opened. Fully quit and reopen After Effects after updating.','success')},function(err){showToast(updateErrorText(err),'error')})}catch(err){showToast(updateErrorText(err),'error')}};
$('updateFailedRetry').onclick=function(){$('updateFailedDialog').close();startUpdateDownload()};
$('softwareCurrentVersion').textContent=CSB_RELEASE_VERSION;$('softwareCurrentVersion').title='Credit Screen Builder '+CSB_RELEASE_VERSION;var splashVersionEl=$('splashVersion');if(splashVersionEl){splashVersionEl.textContent='Version '+CSB_RELEASE_VERSION;splashVersionEl.title='Credit Screen Builder '+CSB_RELEASE_VERSION}
silentStartupUpdateCheck();$('addModificationsBtn').onclick=$('formAddModificationsBtn').onclick=function(){setAudioModificationsVisible(true)};$('removeModificationsBtn').onclick=$('formRemoveModificationsBtn').onclick=removeModifications;$('videoAddModificationsBtn').onclick=$('videoFormAddModificationsBtn').onclick=function(){setVideoModificationsVisible(true)};$('videoRemoveModificationsBtn').onclick=$('videoFormRemoveModificationsBtn').onclick=function(){setVideoModificationsVisible(false)};$('audioModeToggle').onclick=function(){audioEditorMode=audioEditorMode==='composer'?'form':'composer';paintAudioMode()};Object.keys(audioFieldMap).forEach(function(key){audioFieldMap[key].forEach(function(id){var el=$(id);if(!el)return;el.addEventListener('input',function(){updateEditorFrom(key,el.value);if(el.classList.contains('token-input'))sizeTokenInput(el)});el.addEventListener('change',function(){updateEditorFrom(key,el.value)})})});document.addEventListener('input',function(ev){if(ev.target&&ev.target.classList&&ev.target.classList.contains('token-input'))sizeTokenInput(ev.target)});window.addEventListener('resize',refreshTokenInputs);$('errorClose').onclick=hideError;window.addEventListener('focus',function(){if(managed)checkManagedState()});document.addEventListener('visibilitychange',function(){if(!document.hidden&&managed)checkManagedState()});$('audioPresetBtn').onclick=function(){openEditorPresets('audio')};$('textPresetBtn').onclick=function(){openEditorPresets('text')};$('editorPresetClose').onclick=$('editorPresetCancel').onclick=closeEditorPresets;Array.prototype.forEach.call(document.querySelectorAll('[data-editor-preset]'),function(b){b.onclick=function(){var p=b.dataset.editorPreset;if(p==='audio-pixabay')requestAudioPreset('pixabay');else if(p==='text-acknowledgements')requestTextPreset('acknowledgements','Acknowledgements');else requestTextPreset('audio-heading','Audio')}});$('audioPresetConflictCancel').onclick=function(){pendingEditorPreset=null;$('audioPresetConfirmDialog').close()};$('audioPresetConflictApply').onclick=function(){$('audioPresetConfirmDialog').close();applyAudioPresetNow(pendingEditorPreset)};$('textPresetAdd').onclick=function(){applyTextPreset(false)};$('textPresetReplace').onclick=function(){applyTextPreset(true)};$('textPresetActionCancel').onclick=function(){pendingTextPreset=null;$('textPresetActionDialog').close()};$('editorPresetDialog').addEventListener('cancel',function(){pendingEditorPreset=null});
$('imageModeToggle').innerHTML=I.squareChartGantt;$('imagePreviewBtn').innerHTML=I.eye;$('imageModeToggle').onclick=function(){imageEditorMode=imageEditorMode==='composer'?'form':'composer';paintImageMode()};$('imagePreviewBtn').onmousedown=function(ev){ev.preventDefault();openImagePeek()};$('imagePreviewBtn').onmouseup=function(){closeAudioPeek()};Object.keys(imageFieldMap).forEach(function(key){imageFieldMap[key].forEach(function(id){var el=$(id);if(el){el.addEventListener('input',function(){updateImageField(key,el.value)});el.addEventListener('change',function(){updateImageField(key,el.value)})}})});
$('videoModeToggle').innerHTML=I.squareChartGantt;$('videoPreviewBtn').innerHTML=I.eye;$('videoModeToggle').onclick=function(){videoEditorMode=videoEditorMode==='composer'?'form':'composer';paintVideoMode()};$('videoPreviewBtn').onmousedown=function(ev){ev.preventDefault();openVideoPeek()};$('videoPreviewBtn').onmouseup=function(){closeAudioPeek()};Object.keys(videoFieldMap).forEach(function(key){videoFieldMap[key].forEach(function(id){var el=$(id);if(el){el.addEventListener('input',function(){updateVideoField(key,el.value)});el.addEventListener('change',function(){updateVideoField(key,el.value)})}})});
$('writtenModeToggle').innerHTML=I.squareChartGantt;$('writtenPreviewBtn').innerHTML=I.eye;$('writtenModeToggle').onclick=function(){writtenEditorMode=writtenEditorMode==='composer'?'form':'composer';paintWrittenMode()};$('writtenPreviewBtn').onmousedown=function(ev){ev.preventDefault();openWrittenPeek()};$('writtenPreviewBtn').onmouseup=function(){closeAudioPeek()};$('writtenTypeField').onchange=function(){updateWrittenField('format',$('writtenTypeField').value)};[['writtenTextSourceField','textSource'],['writtenPublishedSourceField','textSource'],['writtenLicensedSourceField','textSource'],['writtenTextUrlField','textSourceUrl'],['writtenLicensedUrlField','textSourceUrl'],['writtenAuthorField','author'],['writtenAuthorUrlField','authorUrl'],['writtenRightsField','rightsHolder'],['writtenPublisherField','publisher'],['writtenYearField','year'],['writtenLicenseField','license'],['writtenLicenseUrlField','licenseUrl']].forEach(function(x){$(x[0]).oninput=function(){updateWrittenField(x[1],$(x[0]).value)}});
Array.prototype.forEach.call(document.querySelectorAll('[data-category]'),function(btn){var type=btn.dataset.category,slot=btn.querySelector('.picker-icon,.picker-symbol');if(slot&&blockTypeConfig[type]){slot.className='picker-icon '+(type==='textGroup'?'type-text-neutral':blockTypeConfig[type].className);slot.innerHTML=glyph(blockTypeConfig[type].icon)}});csbInitSplashLabels();csbInitMusic();csbApplyTheme(csbStoredTheme(),false);loadFonts();show('splash');
// ============================================================
// ATTRIBUTION LOOKUP — Find attribution on Pixabay (Audio Credit)
// ============================================================
// Provider adapters return normalized results:
//   { kind, title, creator, creatorUrl, pageUrl, durationLabel, sourceId, sourceLabel, licenseName, licenseUrl }
// Credit types register eligible providers + an apply mapper. Adding Freesound/Openverse (or image credits later)
// means adding an ATTRIB_PROVIDERS entry (and listing it in ATTRIB_TYPE_PROVIDERS) — the dialog stays the same.
// Pixabay today: Music via the unofficial Pixabay Music API, Sound Effects + pasted links via Jina Reader (r.jina.ai),
// because pixabay.com pages sit behind Cloudflare and there is no official audio API. Responses cached 5 minutes.
var PIXABAY_ATTRIB={musicApiBase:'https://92g9yktme1.execute-api.us-east-1.amazonaws.com/prod',musicApiKey:'dA5Wd0nQe08lvUDeiudst6CSjMPTpeqr1nNAsfOD',jinaReaderBase:'https://r.jina.ai/',webBase:'https://pixabay.com',browserUserAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',licenseName:'Pixabay Content License',licenseUrl:'https://pixabay.com/service/license-summary/',userAgent:'CreditScreenBuilder-Attribution/1.0'};
var ATTRIB_STORAGE_KEY='csb.attribSource',ATTRIB_TYPE_PROVIDERS={audio:['pixabay']},ATTRIB_PROVIDERS={},ATTRIB_TYPE_APPLY={};
var audioAttribSearchIcon='<svg class="lucide" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';
var attribExternalIcon='<svg class="lucide" viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
var audioAttribResults=[],audioAttribSelected=null,audioAttribSeq=0,audioAttribBusy=false,audioAttribCache={},audioAttribSourceId='pixabay',audioAttribMenuResult=null,audioAttribTimer=null;
function attribDecodeEntities(s){return String(s||'').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>')}
function attribIsChallengeText(text){return /Just a moment\.\.\.|Performing security verification|challenges\.cloudflare\.com|Target URL returned error 403|Attention Required!\s*\|\s*Cloudflare/i.test(String(text||''))}
function attribHttpGet(url,headers,cb){
  if(typeof window!=='undefined'&&typeof window.__csbAttribHttpGet==='function'){window.__csbAttribHttpGet(url,headers||{},cb);return}
  var lib;
  try{var mods=nodeModules();lib=/^https:/i.test(url)?mods.https:mods.http}catch(e){cb(e);return}
  var done=false;
  function finish(err,body,status){if(done)return;done=true;cb(err,body,status)}
  function request(target,redirects){
    if(redirects>5){finish(new Error('Too many redirects.'));return}
    var req;
    try{req=lib.get(target,{headers:headers||{}},function(res){
      if(res.statusCode>=300&&res.statusCode<400&&res.headers&&res.headers.location){res.resume();var next=(typeof URL==='function')?new URL(res.headers.location,target).toString():res.headers.location;request(next,redirects+1);return}
      var chunks=[];res.setEncoding('utf8');
      res.on('data',function(c){chunks.push(c)});
      res.on('end',function(){var body=chunks.join('');if(res.statusCode<200||res.statusCode>=300){var err=new Error('HTTP '+res.statusCode);err.status=res.statusCode;finish(err,body,res.statusCode)}else finish(null,body,res.statusCode)});
      res.on('error',function(e){finish(e)});
    })}catch(e){finish(e);return}
    req.on('error',function(e){finish(e)});
    req.setTimeout(20000,function(){try{req.destroy(new Error('Request timed out.'))}catch(e){}});
  }
  request(url,0);
}
function attribCachedGet(url,headers,cb){
  var now=Date.now(),hit=audioAttribCache[url];
  if(hit&&now-hit.t<300000){cb(hit.err,hit.body,hit.status);return}
  attribHttpGet(url,headers||{},function(err,body,status){
    body=body||'';
    if(!err&&!attribIsChallengeText(body))audioAttribCache[url]={t:Date.now(),err:null,body:body,status:status||200};
    cb(err,body,status);
  });
}
function attribDurationLabel(value){var s=Math.round(Number(value)||0);if(!(s>0))return '';var m=Math.floor(s/60),r=s%60;return m+':'+(r<10?'0':'')+r}
function attribBootstrapHeaders(kind){return {'Accept':'application/json','X-Fetch-Bootstrap':'1','Referer':PIXABAY_ATTRIB.webBase+(kind==='sfx'?'/sound-effects/':'/music/'),'User-Agent':PIXABAY_ATTRIB.browserUserAgent,'Accept-Language':'en-US,en;q=0.9'}}
function attribBundledHelperPath(mods){
  try{
    var platform=mods.os.platform(),arch='';
    try{arch=mods.os.arch()}catch(e){}
    var path=mods.path,raw=decodeURIComponent(document.location.pathname||'');
    if(platform==='win32'&&/^\/[A-Za-z]:/.test(raw))raw=raw.substring(1);
    var folder='';
    if(platform==='darwin')folder=arch==='x64'?'macos-x64':'macos-arm64';
    else if(platform==='win32')folder=arch==='arm64'?'win-arm64':'win-x64';
    else return '';
    var exe=platform==='win32'?'curl-impersonate.exe':'curl-impersonate';
    var full=path.join(path.dirname(raw),'assets','net','curl-impersonate',folder,exe);
    if(!mods.fs.existsSync(full))return '';
    if(platform==='darwin'){try{mods.fs.chmodSync(full,0o755)}catch(e){}}
    return full;
  }catch(e){return ''}
}
function attribCurlGet(url,headers,cb){
  if(typeof window!=='undefined'&&typeof window.__csbAttribHttpGet==='function'){window.__csbAttribHttpGet(url,headers||{},cb);return}
  var mods;try{mods=nodeModules()}catch(e){cb(e);return}
  var platform='';try{platform=mods.os.platform()}catch(e){}
  var bins=[];
  var bundled=attribBundledHelperPath(mods);
  if(bundled)bins.push({bin:bundled,impersonate:'chrome131'});
  var sysBins=platform==='win32'?['C:\\Windows\\System32\\curl.exe','curl.exe','curl']:['/usr/bin/curl','curl'];
  sysBins.forEach(function(b){bins.push({bin:b,impersonate:''})});
  var baseArgs=['-sS','-L','--compressed','--max-time','25'];
  Object.keys(headers||{}).forEach(function(k){baseArgs.push('-H',k+': '+headers[k])});
  baseArgs.push('-w','\n%{http_code}',url);
  function run(idx,lastErr){
    if(idx>=bins.length){cb(lastErr||new Error('Could not start the system network helper.'));return}
    var entry=bins[idx];
    var args=entry.impersonate?['--impersonate',entry.impersonate].concat(baseArgs):baseArgs;
    try{
      mods.child.execFile(entry.bin,args,{timeout:35000,maxBuffer:8*1024*1024,windowsHide:true},function(err,stdout){
        var out=String(stdout||'');
        var m=/\n(\d{3})\s*$/.exec(out);
        if(!m){
          if(idx+1<bins.length){run(idx+1,err||lastErr);return}
          cb(err||new Error('Network request failed.'));return
        }
        var status=parseInt(m[1],10),body=out.slice(0,m.index);
        if(status>=200&&status<300){cb(null,body,status);return}
        var httpErr=new Error('HTTP '+status);httpErr.status=status;cb(httpErr,body,status);
      });
    }catch(e){if(idx+1<bins.length){run(idx+1,e);return}cb(e)}
  }
  run(0,null);
}
function attribBootstrapProfiles(url,kind){
  var base={'Accept':'application/json','X-Fetch-Bootstrap':'1','Referer':PIXABAY_ATTRIB.webBase+(kind==='sfx'?'/sound-effects/':'/music/'),'User-Agent':PIXABAY_ATTRIB.browserUserAgent,'Accept-Language':'en-US,en;q=0.9'};
  var full={'Accept':'application/json','X-Fetch-Bootstrap':'1','Referer':base.Referer,'User-Agent':PIXABAY_ATTRIB.browserUserAgent,'Accept-Language':'en-US,en;q=0.9','sec-ch-ua':'"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"','sec-ch-ua-mobile':'?0','sec-ch-ua-platform':'"Windows"','sec-fetch-dest':'empty','sec-fetch-mode':'cors','sec-fetch-site':'same-origin'};
  var list=[{url:url,headers:base},{url:url,headers:full}];
  if(/^https:\/\/pixabay\.com\//i.test(url))list.push({url:url.replace(/^https:\/\/pixabay\.com\//i,'https://www.pixabay.com/'),headers:base});
  return list;
}
var audioBootstrapCache={};
function attribBootstrapPage(url,kind,cb){
  var now=Date.now(),hit=audioBootstrapCache[url];
  if(hit&&now-hit.t<300000){cb(null,hit.page);return}
  var profiles=attribBootstrapProfiles(url,kind),idx=0,lastErr=null,triedNode=false;
  function finish(err,page){if(err){cb(err);return}audioBootstrapCache[url]={t:Date.now(),page:page};cb(null,page)}
  function viaNode(){
    if(triedNode){finish(lastErr||new Error('Could not reach Pixabay.'),null);return}
    triedNode=true;
    attribCachedGet(url,profiles[0].headers,function(nerr,nbody){
      if(nerr){finish(lastErr||nerr,null);return}
      try{var data=JSON.parse(nbody);if(!data||typeof data!=='object'||!data.page)throw new Error('Unexpected Pixabay response.');finish(null,data.page)}catch(e){finish(lastErr||e,null)}
    });
  }
  function attempt(){
    if(idx>=profiles.length){viaNode();return}
    var prof=profiles[idx++];
    attribCurlGet(prof.url,prof.headers,function(err,body){
      if(err){lastErr=err;attempt();return}
      try{var data=JSON.parse(body);if(!data||typeof data!=='object'||!data.page)throw new Error('Unexpected Pixabay response.');finish(null,data.page)}
      catch(e){lastErr=new Error('Unexpected Pixabay response.');attempt()}
    });
  }
  attempt();
}
var ATTRIB_PERSIST_KEY='csb.attribCache.v2',ATTRIB_SEARCH_TTL=7*24*3600*1000,ATTRIB_LOOKUP_TTL=30*24*3600*1000,ATTRIB_PERSIST_MAX=80;
function attribPersistRead(){try{var raw=window.localStorage.getItem(ATTRIB_PERSIST_KEY),data=raw?JSON.parse(raw):null;if(!data||typeof data!=='object')data={};if(!data.searches||typeof data.searches!=='object')data.searches={};if(!data.lookups||typeof data.lookups!=='object')data.lookups={};return data}catch(e){return {searches:{},lookups:{}}}}
function attribPersistWrite(data){try{window.localStorage.setItem(ATTRIB_PERSIST_KEY,JSON.stringify(data))}catch(e){}}
function attribPersistGet(section,key,maxAge){var data=attribPersistRead(),entry=data[section]&&data[section][key];if(!entry||!entry.t)return null;if(maxAge&&Date.now()-entry.t>maxAge)return null;return entry.v||null}
function attribPersistGetAny(section,key){var data=attribPersistRead(),entry=data[section]&&data[section][key];return entry&&entry.v?entry.v:null}
function attribPersistSet(section,key,value){var data=attribPersistRead();if(!data[section])data[section]={};data[section][key]={t:Date.now(),v:value};var keys=Object.keys(data[section]);if(keys.length>ATTRIB_PERSIST_MAX){keys.sort(function(a,b){return (data[section][a].t||0)-(data[section][b].t||0)});for(var i=0;i<keys.length-ATTRIB_PERSIST_MAX;i++)delete data[section][keys[i]]}attribPersistWrite(data)}
function attribMicrolinkPage(url,kind,cb){
  var api='https://api.microlink.io/?url='+encodeURIComponent(url);
  attribCachedGet(api,{'Accept':'application/json','User-Agent':PIXABAY_ATTRIB.userAgent},function(err,body){
    if(err){cb(err);return}
    try{
      var data=JSON.parse(body);if(!data||data.status!=='success'||!data.data)throw new Error('Microlink could not read that page.');
      var d=data.data,rawTitle=String(d.title||'').trim(),title=rawTitle,creator='',mm=/^(.+)\s+by\s+(.+)$/i.exec(rawTitle);
      if(mm){title=mm[1].trim();creator=mm[2].trim()}
      if(!title)throw new Error('Microlink returned no title.');
      var pageUrl=/^https?:\/\//i.test(d.url||'')?d.url:url;
      var finalKind=/\/sound-effects\//i.test(pageUrl)?'sfx':(/\/music\//i.test(pageUrl)?'music':(kind==='sfx'?'sfx':'music'));
      cb(null,{kind:finalKind,title:title,creator:creator,creatorUrl:'',pageUrl:pageUrl,durationLabel:''});
    }catch(e){cb(e)}
  });
}
function attribPixabayItemResult(item,kindHint){
  if(!item)return null;
  var user=item.user||{},title=String(item.name||item.title||'').trim();
  if(!title){var fn=String((item.sources&&item.sources.filename)||'').replace(/\.(mp3|wav|ogg|m4a|flac|aac|opus)$/i,'').replace(/[-_]+/g,' ').replace(/\s+\d+\s*$/,'').trim();if(fn)title=fn}
  if(!title&&item.description)title=String(item.description).split(',')[0].trim();
  var href=String(item.href||''),pageUrl=/^https?:\/\//i.test(href)?href:(href?PIXABAY_ATTRIB.webBase+(href.charAt(0)==='/'?'':'/')+href:'');
  var cu=String(user.profileUrl||''),creatorUrl=/^https?:\/\//i.test(cu)?cu:(cu?PIXABAY_ATTRIB.webBase+(cu.charAt(0)==='/'?'':'/')+cu:'');
  if(!title||!pageUrl)return null;
  var isSfx=item.mediaDescriptiveType==='sound_effect'||String(item.mediaSubType)==='4'||/\/sound-effects\//i.test(href)||kindHint==='sfx';
  return {kind:isSfx?'sfx':'music',title:title,creator:String(user.username||user.name||'').trim(),creatorUrl:creatorUrl,pageUrl:pageUrl,durationLabel:attribDurationLabel(item.duration)};
}
function attribPixabaySearchJson(query,kind,cb){
  var section=kind==='sfx'?'sound-effects':'music';
  var url=PIXABAY_ATTRIB.webBase+'/'+section+'/search/'+encodeURIComponent(query)+'/';
  attribBootstrapPage(url,kind,function(err,page){
    if(err){cb(err);return}
    var rows=((page&&page.results)||[]).map(function(it){return attribPixabayItemResult(it,kind)}).filter(Boolean);
    cb(null,rows);
  });
}
function attribPixabayMediaPage(url,kind,cb){
  attribBootstrapPage(url,kind,function(err,page){
    if(err){cb(err);return}
    var r=attribPixabayItemResult(page&&page.mediaItem,kind);
    if(!r){cb(new Error('Could not read that Pixabay page.'));return}
    cb(null,r);
  });
}
function attribKindLabel(r){return r.kind==='music'?'Music':'Sound effect'}
function attribRowSubtitle(r){var parts=[];if(r.creator)parts.push(r.creator);parts.push(attribKindLabel(r));if(r.durationLabel)parts.push(r.durationLabel);return parts.join(' · ')}
function attribRelevance(r,query){
  var t=String(r.title||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),q=String(query||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  if(!q||!t)return 0;
  if(t===q)return 100;
  if(t.indexOf(q)===0)return 88;
  if(t.indexOf(q)>=0)return 78;
  var qs=q.split(' ').filter(Boolean),ts=t.split(' '),hits=0,score=0;
  qs.forEach(function(w){if(ts.indexOf(w)>=0)hits++;if(w.length>2&&t.indexOf(w)>=0)score+=8});
  if(hits===qs.length)return 68+score;
  return score+hits*10;
}
function attribSortResults(list,query){var indexed=list.map(function(r,i){return{r:r,i:i,s:attribRelevance(r,query)}});indexed.sort(function(a,b){return b.s-a.s||a.i-b.i});return indexed.map(function(x){return x.r})}
function attribMusicResultFromApi(t){
  if(!t)return null;
  var a=t.artist||{};
  var creator=String(a.username||a.name||'').trim();
  return {kind:'music',title:String(t.name||'').trim(),creator:creator,creatorUrl:String(a.profile_url||''),pageUrl:String(t.page_url||''),durationLabel:String(t.duration||'')};
}
function attribParseJinaRows(text,kind){
  if(attribIsChallengeText(text))return [];
  var out=[],seen={};
  var re=kind==='sfx'?/\[([^\]]+)\]\((https:\/\/pixabay\.com\/sound-effects\/[^)\s]+-\d+\/?)\)\[([^\]]*)\]\((https:\/\/pixabay\.com\/users\/[^)\s]+-\d+\/?)\)/g:/\[([^\]]+)\]\((https:\/\/pixabay\.com\/music\/[^)\s]+-\d+\/?)\)\[([^\]]*)\]\((https:\/\/pixabay\.com\/users\/[^)\s]+-\d+\/?)\)/g;
  var m;
  while((m=re.exec(String(text||'')))){
    var url=m[2];if(seen[url])continue;seen[url]=true;
    out.push({kind:kind,title:attribDecodeEntities(m[1]).trim(),creator:attribDecodeEntities(m[3]).trim(),creatorUrl:m[4],pageUrl:url,durationLabel:''});
  }
  return out;
}
function attribParseJinaPage(text,fallbackUrl,kind){
  if(!text||attribIsChallengeText(text))return null;
  var titleMatch=text.match(/^Title:\s*(.+)$/m),srcMatch=text.match(/^URL Source:\s*(\S+)/m);
  var rawTitle=titleMatch?attribDecodeEntities(titleMatch[1]).trim():'',title=rawTitle,creator='';
  var by=rawTitle.match(/^(.+?)\s+by\s+(.+)$/);
  if(by){title=by[1].trim();creator=by[2].trim()}
  if(!title)return null;
  var pageUrl=fallbackUrl;
  if(srcMatch&&/^https?:\/\//i.test(srcMatch[1])&&/(^|\.)pixabay\.com\//i.test(srcMatch[1].replace(/^https?:\/\//i,'')))pageUrl=srcMatch[1];
  var prof=text.match(/\[[^\]]*\]\((https:\/\/pixabay\.com\/users\/[a-z0-9_-]+-\d+\/?)\)/i);
  return {kind:kind,title:title,creator:creator,creatorUrl:prof?prof[1]:'',pageUrl:pageUrl,durationLabel:''};
}
function pixabaySearchMusic(query,cb){
  var ck='music:'+String(query||'').trim().toLowerCase();
  var cached=attribPersistGet('searches',ck,ATTRIB_SEARCH_TTL);
  if(cached){cb(null,cached);return}
  function done(err,list,persist){
    if(!err&&list&&list.length){if(persist)attribPersistSet('searches',ck,list);cb(null,list);return}
    if(err){var stale=attribPersistGetAny('searches',ck);if(stale&&stale.length){cb(null,stale);return}}
    cb(err,list);
  }
  attribPixabaySearchJson(query,'music',function(berr,blist){
    if(!berr){done(null,blist||[],true);return}
    var url=PIXABAY_ATTRIB.musicApiBase+'/v1/search?q='+encodeURIComponent(query);
    attribCachedGet(url,{'x-api-key':PIXABAY_ATTRIB.musicApiKey,'User-Agent':PIXABAY_ATTRIB.userAgent},function(err,body){
      if(!err){
        try{var data=JSON.parse(body);var list=(data.tracks||[]).map(attribMusicResultFromApi).filter(function(r){return r&&r.title&&r.pageUrl});done(null,list,false);return}catch(e){err=e}
      }
      var jurl=PIXABAY_ATTRIB.jinaReaderBase+'https://pixabay.com/music/search/'+encodeURIComponent(query)+'/';
      attribCachedGet(jurl,{'User-Agent':PIXABAY_ATTRIB.userAgent},function(jerr,jbody){
        if(jerr){done(jerr,null);return}
        if(attribIsChallengeText(jbody)){done(new Error('Pixabay music search is blocked right now.'),null);return}
        done(null,attribParseJinaRows(jbody||'','music'),false);
      });
    });
  });
}
function pixabaySearchSfx(query,cb){
  var ck='sfx:'+String(query||'').trim().toLowerCase();
  var cached=attribPersistGet('searches',ck,ATTRIB_SEARCH_TTL);
  if(cached){cb(null,cached);return}
  function done(err,list,persist){
    if(!err&&list&&list.length){if(persist)attribPersistSet('searches',ck,list);cb(null,list);return}
    if(err){var stale=attribPersistGetAny('searches',ck);if(stale&&stale.length){cb(null,stale);return}}
    cb(err,list);
  }
  attribPixabaySearchJson(query,'sfx',function(berr,blist){
    if(!berr){done(null,blist||[],true);return}
    var jurl=PIXABAY_ATTRIB.jinaReaderBase+'https://pixabay.com/sound-effects/search/'+encodeURIComponent(query)+'/';
    attribCachedGet(jurl,{'User-Agent':PIXABAY_ATTRIB.userAgent},function(jerr,jbody){
      if(jerr){done(jerr,null);return}
      if(attribIsChallengeText(jbody)){done(new Error('Pixabay sound-effect search is blocked right now.'),null);return}
      done(null,attribParseJinaRows(jbody||'','sfx'),false);
    });
  });
}
function attribLooksLikeAudioFile(v){return /\.(mp3|wav|ogg|m4a|flac|aac|opus)$/i.test(String(v||'').trim())}
function attribFilenameBase(v){return String(v||'').trim().replace(/^.*[\\\/]/,'')}
function attribFilenameToText(v){return attribFilenameBase(v).replace(/\.(mp3|wav|ogg|m4a|flac|aac|opus)$/i,'').replace(/[-_]+/g,' ').replace(/\s+\d{2,}\s*$/,'').replace(/\s+/g,' ').trim()}

function attribParsePixabayInput(value){
  var raw=String(value||'').trim();if(!raw)return null;
  if(/^\d+$/.test(raw))return {id:raw,kind:'music',url:''};
  if(attribLooksLikeAudioFile(raw)){
    var fm=attribFilenameBase(raw).match(/^(.*?)-?(\d+)\.(?:mp3|wav|ogg|m4a|flac|aac|opus)$/i);
    if(fm&&fm[2])return {id:fm[2],kind:'music',url:'',filename:true,text:attribFilenameToText(raw)};
    return null;
  }
  var candidate=raw;
  if(!/^https?:\/\//i.test(candidate)){if(/^(www\.)?pixabay\.com\//i.test(candidate))candidate='https://'+candidate;else return null}
  var u;try{u=new URL(candidate)}catch(e){return null}
  if(!/(^|\.)pixabay\.com$/i.test(u.hostname))return null;
  var m=u.pathname.match(/\/(music|sound-effects)\/(?:[^\/]*?-)?(\d+)\/?$/i);
  if(!m)return null;
  return {id:m[2],kind:m[1].toLowerCase()==='music'?'music':'sfx',url:u.origin+u.pathname};
}function attribFetchMusicTrack(id,cb){
  var url=PIXABAY_ATTRIB.musicApiBase+'/v1/tracks/'+encodeURIComponent(id);
  attribCachedGet(url,{'x-api-key':PIXABAY_ATTRIB.musicApiKey,'User-Agent':PIXABAY_ATTRIB.userAgent},function(err,body){
    if(err){cb(err);return}
    try{var data=JSON.parse(body),t=data.track||data,r=attribMusicResultFromApi(t);if(!r||!r.title)throw new Error('No track in response.');cb(null,r)}catch(e){cb(e)}
  });
}
function attribFetchPixabayPage(url,kind,cb){
  attribPixabayMediaPage(url,kind,function(berr,result){
    if(!berr){cb(null,result);return}
    var jurl=PIXABAY_ATTRIB.jinaReaderBase+url;
    attribCachedGet(jurl,{'User-Agent':PIXABAY_ATTRIB.userAgent},function(jerr,body){
      if(!jerr){
        var r=attribParseJinaPage(body||'',url,kind);
        if(r){cb(null,r);return}
      }
      attribMicrolinkPage(url,kind,cb);
    });
  });
}
function attribLookupManual(value,cb){
  var parsed=attribParsePixabayInput(value);
  if(!parsed){cb(new Error('Paste a Pixabay link, track ID or MP3 filename.'));return}
  var ck=parsed.kind==='sfx'?'sfx-url:'+parsed.url:(parsed.filename?'file:'+parsed.id+':'+String(parsed.text||'').toLowerCase():(parsed.url?'music-url:'+parsed.url:'music-id:'+parsed.id));
  var cached=attribPersistGet('lookups',ck,ATTRIB_LOOKUP_TTL);
  if(cached){cb(null,cached);return}
  function done(err,result){
    if(!err&&result){attribPersistSet('lookups',ck,result);cb(null,result);return}
    var stale=attribPersistGetAny('lookups',ck);
    if(stale){cb(null,stale);return}
    cb(err,null);
  }
  if(parsed.kind==='sfx'){
    if(!parsed.url){cb(new Error('For sound effects, paste the full Pixabay link.'));return}
    attribFetchPixabayPage(parsed.url,'sfx',done);return;
  }
  if(parsed.filename){
    var matchRe=new RegExp('-'+String(parsed.id).replace(/[^0-9]/g,'')+'\\/?$');
    var fnPage=PIXABAY_ATTRIB.webBase+'/music/'+encodeURIComponent(parsed.id)+'/';
    attribPixabayMediaPage(fnPage,'music',function(perr,pres){
      if(!perr){done(null,pres);return}
      pixabaySearchSfx(parsed.text,function(serr,list){
        var hit=null;
        if(!serr)(list||[]).some(function(r){if(r&&matchRe.test(String(r.pageUrl||''))){hit=r;return true}return false});
        if(hit){done(null,hit);return}
        attribMicrolinkPage(fnPage,'music',function(merr,mres){
          if(!merr){done(null,mres);return}
          done(new Error('No Pixabay track found for "'+attribFilenameBase(value)+'". Try searching by title or paste the Pixabay page link.'),null);
        });
      });
    });
    return;
  }
  if(parsed.url){attribFetchPixabayPage(parsed.url,'music',done);return}
  var pageUrl=PIXABAY_ATTRIB.webBase+'/music/'+encodeURIComponent(parsed.id)+'/';
  attribPixabayMediaPage(pageUrl,'music',function(perr,pres){
    if(!perr){done(null,pres);return}
    attribFetchMusicTrack(parsed.id,function(err,result){
      if(!err){done(null,result);return}
      attribMicrolinkPage(pageUrl,'music',function(merr,mres){
        if(!merr){done(null,mres);return}
        done(new Error(err&&err.status===404?'No Pixabay music track found for ID '+parsed.id+'. For sound effects, paste the full Pixabay link.':(err&&err.message?err.message:'Lookup failed.')),null);
      });
    });
  });
}
function attribTagResult(provider,r){
  if(!r)return r;
  r.sourceId=provider.id;r.sourceLabel=provider.label;
  if(!r.licenseName)r.licenseName=provider.licenseName||'';
  if(!r.licenseUrl)r.licenseUrl=provider.licenseUrl||'';
  return r;
}
function attribTagResults(provider,list){return (list||[]).map(function(r){return attribTagResult(provider,r)}).filter(function(r){return r&&r.title&&r.pageUrl})}
ATTRIB_PROVIDERS.pixabay={
  id:'pixabay',label:'Pixabay',creditTypes:['audio'],licenseName:PIXABAY_ATTRIB.licenseName,licenseUrl:PIXABAY_ATTRIB.licenseUrl,
  searchLinks:function(query){
    var base='https://pixabay.com/',q=String(query||'').trim();
    return [
      {label:'Music ↗',url:q?base+'music/search/'+encodeURIComponent(q)+'/':base+'music/'},
      {label:'Sound effects ↗',url:q?base+'sound-effects/search/'+encodeURIComponent(q)+'/':base+'sound-effects/'}
    ];
  },
  search:function(query,cb,opts){
    var doneCount=0,music=null,sfx=null,musicErr=null,sfxErr=null,finished=false;
    function build(){
      var items=(music||[]).concat(sfx||[]),failed=!!(musicErr&&sfxErr),note='';
      if(items.length){
        if(musicErr&&!(music||[]).length)note='music search unavailable, showing sound effects.';
        else if(sfxErr&&!(sfx||[]).length)note='sound-effect search unavailable, showing music.';
      }
      var doneMusic=(music!==null)||!!musicErr,doneSfx=(sfx!==null)||!!sfxErr;
      return {items:attribTagResults(ATTRIB_PROVIDERS.pixabay,items),failed:failed,note:note,doneMusic:doneMusic,doneSfx:doneSfx,partial:!(doneMusic&&doneSfx)};
    }
    function publish(){
      if(finished||!opts||typeof opts.onUpdate!=='function')return;
      var res=build();
      if(res.items.length||res.doneMusic||res.doneSfx)opts.onUpdate(res);
    }
    function finish(){
      doneCount++;if(doneCount<2)return;
      finished=true;cb(build());
    }
    pixabaySearchMusic(query,function(err,list){if(err)musicErr=err;else music=list||[];publish();finish()});
    pixabaySearchSfx(query,function(err,list){if(err)sfxErr=err;else sfx=list||[];publish();finish()});
  },
  resolve:function(value,cb){attribLookupManual(value,function(err,result){if(err){cb(err);return}cb(null,attribTagResult(ATTRIB_PROVIDERS.pixabay,result))})}
};
ATTRIB_TYPE_APPLY.audio=function(f,r){
  f.title=r.title||f.title;f.titleLink=r.pageUrl||'';f.creator=r.creator||'';f.creatorLink=r.creatorUrl||'';
  f.source=r.sourceLabel||'Pixabay';f.license=r.licenseName||PIXABAY_ATTRIB.licenseName;f.licenseLink=r.licenseUrl||PIXABAY_ATTRIB.licenseUrl;
};
function attribProvidersFor(type){return (ATTRIB_TYPE_PROVIDERS[type]||[]).map(function(id){return ATTRIB_PROVIDERS[id]}).filter(Boolean)}
function attribActiveProvider(){var list=attribProvidersFor('audio');for(var i=0;i<list.length;i++)if(list[i].id===audioAttribSourceId)return list[i];return list[0]||ATTRIB_PROVIDERS.pixabay}
function attribSearchLinksFor(provider,query){try{return provider&&typeof provider.searchLinks==='function'?(provider.searchLinks(String(query||'').trim())||[]):[]}catch(e){return[]}}
// CSInterface in src/jsx is a minimal evalScript stub (no openURLInDefaultBrowser), so open links through CEP's util API with a Node fallback.
function openExternalUrl(url){
  url=String(url||'');
  if(!/^https?:\/\//i.test(url))throw new Error('Unsupported link.');
  try{if(window.cep&&window.cep.util&&typeof window.cep.util.openURLInDefaultBrowser==='function'){window.cep.util.openURLInDefaultBrowser(url);return}}catch(e){}
  try{if(window.__adobe_cep__&&typeof window.__adobe_cep__.openURLInDefaultBrowser==='function'){window.__adobe_cep__.openURLInDefaultBrowser(url);return}}catch(e){}
  try{var pending=updateBridge().openUrl(url);if(pending&&pending.catch)pending.catch(function(err){showToast(updateErrorText(err),'error')});return}catch(e){}
  try{window.open(url,'_blank');return}catch(e){}
  throw new Error('Could not open the link.');
}
function attribStatus(msg,isError){var el=$('audioAttribStatus');if(!el)return;el.textContent=msg||'';el.className='attrib-status'+(isError?' error':'')}
function attribRenderSourceLinks(){
  var wrap=$('audioAttribLinks');if(!wrap)return;wrap.innerHTML='';
  var p=attribActiveProvider();if(!p)return;
  wrap.appendChild(document.createTextNode('Open on '+p.label+': '));
  var rawQuery=String($('audioAttribQuery').value||'').trim(),query=attribLooksLikeAudioFile(rawQuery)?attribFilenameToText(rawQuery):rawQuery;
  var links=attribSearchLinksFor(p,query);
  links.forEach(function(link,index){
    if(index>0)wrap.appendChild(document.createTextNode(' · '));
    var b=document.createElement('button');b.type='button';b.className='attrib-link attrib-link-'+index;b.textContent=link.label;
    b.onclick=function(){var cur=attribActiveProvider(),rq=String($('audioAttribQuery').value||'').trim(),cq=attribLooksLikeAudioFile(rq)?attribFilenameToText(rq):rq,live=attribSearchLinksFor(cur,cq),target=live[index]||link;try{openExternalUrl(target.url)}catch(e){fail(e)}};
    wrap.appendChild(b);
  });
}function attribInitSources(){
  var sel=$('audioAttribSource');if(!sel)return;
  var list=attribProvidersFor('audio');sel.innerHTML='';
  list.forEach(function(p){var o=document.createElement('option');o.value=p.id;o.textContent=p.label;sel.appendChild(o)});
  var saved='';try{saved=window.localStorage.getItem(ATTRIB_STORAGE_KEY)||''}catch(e){}
  if(!saved||!list.some(function(p){return p.id===saved}))saved=list.length?list[0].id:'pixabay';
  audioAttribSourceId=saved;sel.value=audioAttribSourceId;
}
function attribOpenResultPage(r){if(!r||!r.pageUrl)return;try{openExternalUrl(r.pageUrl)}catch(e){fail(e)}}
function attribCopyText(text,cb){
  if(typeof window!=='undefined'&&typeof window.__csbAttribCopy==='function'){window.__csbAttribCopy(text,cb);return}
  function legacy(){try{var ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.left='-9999px';document.body.appendChild(ta);ta.select();var ok=document.execCommand('copy');document.body.removeChild(ta);return !!ok}catch(e){return false}}
  if(navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){navigator.clipboard.writeText(text).then(function(){cb(true)}).catch(function(){cb(legacy())});return}
  cb(legacy());
}
function attribCloseRowMenu(){var m=$('audioAttribMenu');if(m)m.hidden=true;audioAttribMenuResult=null}
function attribOpenRowMenu(r,row){
  var menu=$('audioAttribMenu'),modal=document.querySelector('#audioAttribDialog .attrib-modal');if(!menu||!modal)return;
  attribCloseRowMenu();audioAttribMenuResult=r;menu.hidden=false;
  var mr=modal.getBoundingClientRect(),rowRect=row.getBoundingClientRect(),mw=menu.offsetWidth||194,mh=menu.offsetHeight||76;
  var left=rowRect.right-mr.left-mw;left=Math.max(6,Math.min(left,mr.width-mw-6));
  var top=rowRect.bottom-mr.top+4;if(top+mh>mr.height-4)top=Math.max(6,rowRect.top-mr.top-mh-4);
  menu.style.left=left+'px';menu.style.top=top+'px';
}
function attribRenderResults(){
  var list=$('audioAttribResults');list.innerHTML='';attribCloseRowMenu();
  audioAttribResults.forEach(function(r,index){
    var b=document.createElement('div');b.className='picker attrib-row';b.setAttribute('role','option');b.setAttribute('tabindex','0');b.setAttribute('data-index',String(index));
    var sel=audioAttribSelected===r;b.classList.toggle('selected',sel);b.setAttribute('aria-selected',sel?'true':'false');
    var copy=document.createElement('span');copy.className='picker-copy';var strong=document.createElement('strong');strong.textContent=r.title;var small=document.createElement('small');small.textContent=attribRowSubtitle(r);copy.appendChild(strong);copy.appendChild(small);
    var badge=document.createElement('span');badge.className='attrib-kind '+(r.kind==='music'?'kind-music':'kind-sfx');badge.textContent=r.kind==='music'?'Music':'SFX';
    var ob=document.createElement('button');ob.type='button';ob.className='attrib-open-btn';ob.setAttribute('data-tooltip','Open on '+(r.sourceLabel||'source'));ob.setAttribute('aria-label','Open source page');ob.innerHTML=attribExternalIcon;
    ob.onclick=function(ev){ev.stopPropagation();attribOpenResultPage(r)};
    b.appendChild(copy);b.appendChild(badge);b.appendChild(ob);
    b.onclick=function(){attribSelect(r)};
    b.ondblclick=function(){attribSelect(r);attribApply()};
    b.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();attribSelect(r)}};
    b.oncontextmenu=function(ev){ev.preventDefault();ev.stopPropagation();attribSelect(r);attribOpenRowMenu(r,b);return false};
    list.appendChild(b);
  });
}
function attribSelect(r){
  audioAttribSelected=r;
  Array.prototype.forEach.call(document.querySelectorAll('#audioAttribResults .attrib-row'),function(el){var on=audioAttribResults[Number(el.getAttribute('data-index'))]===r;el.classList.toggle('selected',on);el.setAttribute('aria-selected',on?'true':'false')});
  $('audioAttribApply').disabled=!r;
}
function attribNormalizeUploader(v){return String(v||'').toLowerCase().replace(/^@+/,'').replace(/[\s_-]+/g,'')}
function attribFilterByAuthor(items,author){
  var raw=String(author||'').trim();
  if(!raw)return {items:items||[],note:'',filtered:false,missed:false};
  var needle=attribNormalizeUploader(raw);
  if(!needle)return {items:items||[],note:'',filtered:false,missed:false};
  var matching=(items||[]).filter(function(r){return r&&attribNormalizeUploader(r.creator).indexOf(needle)>=0});
  if(matching.length)return {items:matching,note:'matched uploader “'+raw+'”.',filtered:true,missed:false};
  return {items:items||[],note:'no uploader matched “'+raw+'”, showing all results.',filtered:false,missed:true};
}
function attribSetSearchBusy(busy){
  var btn=$('audioAttribSearch');if(!btn)return;
  audioAttribBusy=!!busy;
  btn.textContent=busy?'Cancel':'Search';
  btn.classList.toggle('is-cancel',!!busy);
  btn.setAttribute('aria-label',busy?'Cancel search':'Search');
  btn.disabled=false;
}
function attribClearSearchTimer(){if(audioAttribTimer){clearTimeout(audioAttribTimer);audioAttribTimer=null;}}
function attribStopBusySearch(){if(audioAttribBusy){audioAttribSeq++;attribClearSearchTimer();attribSetSearchBusy(false);}}
function attribCancelSearch(){
  if(!audioAttribBusy)return;
  audioAttribSeq++;attribClearSearchTimer();attribSetSearchBusy(false);
  if(audioAttribResults&&audioAttribResults.length)attribStatus('Search cancelled — showing partial results.');
  else attribStatus('Search cancelled.');
}
function attribSetResults(list,query){audioAttribResults=attribSortResults(list,query);audioAttribSelected=null;$('audioAttribApply').disabled=true;attribRenderResults()}
function attribCloseDialog(){audioAttribSeq++;attribClearSearchTimer();attribSetSearchBusy(false);attribCloseRowMenu();$('audioAttribSearch').disabled=false;$('audioAttribLookup').disabled=false;$('audioAttribDialog').close()}
function attribResetDialog(query){
  audioAttribSeq++;attribClearSearchTimer();attribSetSearchBusy(false);audioAttribResults=[];audioAttribSelected=null;attribCloseRowMenu();
  $('audioAttribQuery').value=query||'';if($('audioAttribAuthor'))$('audioAttribAuthor').value='';$('audioAttribLink').value='';$('audioAttribResults').innerHTML='';$('audioAttribApply').disabled=true;$('audioAttribSearch').disabled=false;$('audioAttribLookup').disabled=false;
  if($('audioAttribSource'))$('audioAttribSource').value=audioAttribSourceId;
  attribRenderSourceLinks();attribStatus('');
}
function attribRunSearch(query,author){
  query=String(query||'').trim();
  if(author===undefined||author===null)author=($('audioAttribAuthor')?$('audioAttribAuthor').value:'');
  author=String(author||'').trim();
  if(!query){attribStatus('Enter a title to search, or paste a link below.');return}
  var provider=attribActiveProvider();
  if(!provider||typeof provider.search!=='function'){attribStatus('Search is not available for this source.',true);return}
  attribClearSearchTimer();
  var seq=++audioAttribSeq;
  attribSetSearchBusy(true);
  $('audioAttribApply').disabled=true;$('audioAttribResults').innerHTML='';attribCloseRowMenu();audioAttribResults=[];audioAttribSelected=null;
  var lastRes=null,currentText='',finished=false;
  function renderRes(res){
    var filtered=attribFilterByAuthor((res&&res.items)||[],author);
    var sorted=attribSortResults(filtered.items,currentText);
    var prev=audioAttribSelected;
    audioAttribResults=sorted;
    audioAttribSelected=(prev&&sorted.indexOf(prev)>=0)?prev:null;
    $('audioAttribApply').disabled=!audioAttribSelected;
    attribRenderResults();
    return {filtered:filtered,sorted:sorted};
  }
  audioAttribTimer=setTimeout(function(){
    if(seq!==audioAttribSeq||finished)return;
    finished=true;audioAttribSeq++;attribClearSearchTimer();attribSetSearchBusy(false);
    var res=lastRes;
    if(res&&(res.items||[]).length){
      var r=renderRes(res);
      if(r.sorted.length){
        var missing=!res.doneMusic?'Music':(!res.doneSfx?'Sound effects':'');
        var showing=(res.doneMusic&&!res.doneSfx)?'Music results':((res.doneSfx&&!res.doneMusic)?'Sound effects results':'partial results');
        attribStatus('Search timed out — showing '+showing+'. Try again'+(missing?' for '+missing:'')+'.',true);
        return;
      }
    }
    attribStatus('Search took too long — try again or paste a link below.',true);
  },30000);
  function runTextSearch(text){
    currentText=text;
    attribStatus('Searching '+provider.label+'…');
    provider.search(text,function(res){
      if(seq!==audioAttribSeq||finished)return;
      finished=true;attribClearSearchTimer();attribSetSearchBusy(false);
      res=res||{};lastRes=res;
      var rawItems=res.items||[];
      if(!rawItems.length){
        audioAttribResults=[];audioAttribSelected=null;$('audioAttribApply').disabled=true;attribRenderResults();
        if(res.failed)attribStatus("Couldn't reach "+provider.label+" search. Check your connection or paste a link below.",true);
        else attribStatus('No matches found — check the spelling, or paste a link below.');
        return;
      }
      var r=renderRes(res),n=r.sorted.length;
      if(!n){attribStatus('No matches found — check the spelling, or paste a link below.');return;}
      var msg=n+' result'+(n===1?'':'s')+' found — ';
      if(r.filtered.filtered||r.filtered.missed)msg+=r.filtered.note;
      else if(res.note)msg+=res.note;
      else msg+='select one, then Apply.';
      attribStatus(msg);
    },{
      onUpdate:function(res){
        if(seq!==audioAttribSeq||finished)return;
        lastRes=res||{};
        var r=renderRes(lastRes),n=r.sorted.length;
        if(n){
          var waiting=!lastRes.doneMusic?'Music':(!lastRes.doneSfx?'Sound effects':'');
          if(waiting)attribStatus(n+' result'+(n===1?'':'s')+' so far — still waiting for '+waiting+'…');
        }else if(lastRes.doneMusic&&!lastRes.doneSfx){
          attribStatus('No Music matches yet — still waiting for Sound effects…');
        }else if(lastRes.doneSfx&&!lastRes.doneMusic){
          attribStatus('No Sound effects matches yet — still waiting for Music…');
        }else{
          attribStatus('Searching '+provider.label+'…');
        }
      }
    });
  }
  if(attribLooksLikeAudioFile(query)&&typeof provider.resolve==='function'){
    attribStatus('Looking up file name…');
    provider.resolve(query,function(err,result){
      if(seq!==audioAttribSeq||finished)return;
      if(!err&&result){
        finished=true;attribClearSearchTimer();attribSetSearchBusy(false);
        audioAttribResults=[result];audioAttribSelected=result;attribRenderResults();$('audioAttribApply').disabled=false;
        attribStatus('Matched from file name — press Apply.');
        return;
      }
      runTextSearch(attribFilenameToText(query)||query);
    });
    return;
  }
  runTextSearch(query);
}
function attribRunLookup(){
  if(audioAttribBusy)attribStopBusySearch();
  var value=$('audioAttribLink').value,provider=attribActiveProvider();
  var seq=++audioAttribSeq;audioAttribBusy=false;attribClearSearchTimer();attribSetSearchBusy(false);$('audioAttribLookup').disabled=true;
  audioAttribSelected=null;$('audioAttribApply').disabled=true;attribCloseRowMenu();attribRenderResults();attribStatus('Looking up…');
  if(!provider||typeof provider.resolve!=='function'){$('audioAttribLookup').disabled=false;attribStatus('Lookup is not available for this source.',true);return}
  provider.resolve(value,function(err,result){
    if(seq!==audioAttribSeq)return;
    $('audioAttribLookup').disabled=false;
    if(err){attribStatus((err&&err.message)?err.message:'Lookup failed.',true);return}
    audioAttribResults=[result];audioAttribSelected=result;attribRenderResults();$('audioAttribApply').disabled=false;attribStatus('Found "'+result.title+'" — press Apply.');
  });
}
function attribApply(){
  if(!audioAttribSelected)return;
  var block=blocks.find(function(item){return item.id===selectedId});
  if(!block||block.type!=='audio'){attribStatus('Open an Audio Credit first.',true);return}
  var applyFn=ATTRIB_TYPE_APPLY.audio;if(typeof applyFn!=='function')return;
  applyFn(block.fields,audioAttribSelected);
  writeAudioViews(block.fields);if($('editorTitle'))$('editorTitle').textContent=block.fields.title||'Untitled Audio';dirty=true;
  attribCloseDialog();setTimeout(refreshTokenInputs,0);
}
function openAudioAttribution(){
  var title=String(($('titleField')&&$('titleField').value)||'').trim();
  attribResetDialog(title);$('audioAttribDialog').showModal();
  if(title){attribRunSearch(title);return}
  attribStatus('Enter a title to search, or paste a link below.');
  setTimeout(function(){try{$('audioAttribQuery').focus()}catch(e){}},0);
}
$('audioAttribBtn').innerHTML=audioAttribSearchIcon;$('audioAttribFormBtn').innerHTML=audioAttribSearchIcon;
$('audioAttribBtn').onclick=openAudioAttribution;$('audioAttribFormBtn').onclick=openAudioAttribution;
attribInitSources();
$('audioAttribSource').onchange=function(){
  audioAttribSourceId=this.value;
  try{window.localStorage.setItem(ATTRIB_STORAGE_KEY,audioAttribSourceId)}catch(e){}
  attribRenderSourceLinks();
  if($('audioAttribDialog').open)attribRunSearch($('audioAttribQuery').value,($('audioAttribAuthor')?$('audioAttribAuthor').value:''));
};
$('audioAttribSearch').onclick=function(){if(audioAttribBusy){attribCancelSearch();return}attribRunSearch($('audioAttribQuery').value,$('audioAttribAuthor')?$('audioAttribAuthor').value:'')};
function attribSearchKey(ev){if(ev.key==='Enter'){ev.preventDefault();if(!audioAttribBusy)attribRunSearch($('audioAttribQuery').value,$('audioAttribAuthor')?$('audioAttribAuthor').value:'')}}
$('audioAttribQuery').onkeydown=attribSearchKey;
if($('audioAttribAuthor'))$('audioAttribAuthor').onkeydown=attribSearchKey;
$('audioAttribLookup').onclick=attribRunLookup;
$('audioAttribLink').onkeydown=function(ev){if(ev.key==='Enter'){ev.preventDefault();attribRunLookup()}};
$('audioAttribApply').onclick=attribApply;
$('audioAttribCancel').onclick=attribCloseDialog;
$('audioAttribMenuOpen').onclick=function(){var r=audioAttribMenuResult;attribCloseRowMenu();if(r)attribOpenResultPage(r)};
$('audioAttribMenuCopy').onclick=function(){var r=audioAttribMenuResult;attribCloseRowMenu();if(!r||!r.pageUrl)return;attribCopyText(r.pageUrl,function(ok){if(!ok)attribStatus("Couldn't copy the page URL.",true);else attribStatus('Page URL copied.')})};
$('audioAttribDialog').addEventListener('cancel',function(ev){
  var m=$('audioAttribMenu');
  if(m&&!m.hidden){ev.preventDefault();attribCloseRowMenu();return}
  audioAttribSeq++;attribClearSearchTimer();attribSetSearchBusy(false);$('audioAttribSearch').disabled=false;$('audioAttribLookup').disabled=false;
});
document.addEventListener('click',function(ev){
  var m=$('audioAttribMenu');
  if(m&&!m.hidden&&!(ev.target&&ev.target.closest&&ev.target.closest('#audioAttribMenu')))attribCloseRowMenu();
},true);
document.addEventListener('contextmenu',function(ev){
  var m=$('audioAttribMenu');
  if(m&&!m.hidden&&!(ev.target&&ev.target.closest&&(ev.target.closest('#audioAttribMenu')||ev.target.closest('.attrib-row'))))attribCloseRowMenu();
},true);
$('audioAttribResults').addEventListener('scroll',attribCloseRowMenu);
window.addEventListener('resize',attribCloseRowMenu);

// ============================================================
// QUICK TOUR (0.17.0) — first-launch walkthrough, replayable from Settings
// ============================================================
var CSB_TOUR_KEY='csb.tourSeen',tourStep=0,tourBound=false;
var TOUR_ICON={
  arrowDown:'<svg class="lucide" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
  search:'<svg class="lucide" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  music:'<svg class="lucide" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  image:'<svg class="lucide" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
  video:'<svg class="lucide" viewBox="0 0 24 24"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/></svg>',
  external:'<svg class="lucide" viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>'
};
function csbTourSeen(){try{return window.localStorage.getItem(CSB_TOUR_KEY)==='1'}catch(e){return false}}
function csbMarkTourSeen(){try{window.localStorage.setItem(CSB_TOUR_KEY,'1')}catch(e){}}
function tourTypeRow(cls,icon,title,sub){return '<div class="qt-type"><span class="qt-sprite '+cls+'">'+icon+'</span><span class="qt-type-copy"><strong>'+title+'</strong><small>'+sub+'</small></span><span class="qt-chev">'+I.chevronRight+'</span></div>';}
function tourSettingsMenuSrc(){
  var t=document.documentElement.getAttribute('data-theme');
  if(t!=='blueprint'&&t!=='deep'&&t!=='win95'&&t!=='minecraft'&&t!=='animalcrossing')t='bright';
  return 'assets/tour/settings-menu-'+t+'.png';
}
function tourSteps(){return [
  {
    title:'Welcome to Credit Screen Builder',
    copy:'Start with <strong>New Credits</strong> to set the name, format, frame rate, mode and scroll duration. On <strong>Auto</strong>, credits that run too long get a scroll automatically. Or open an existing one with <strong>Load Credits.</strong>',
    art:'<div class="qt qt-welcome"><span class="qt-btn qt-primary">New Credits</span><span class="qt-btn qt-secondary">Load Credits…</span></div>'
  },
  {
    title:'Add and edit credits',
    copy:'Tap <strong>+</strong> to add a credit, then choose Text, Audio, Image, Video or Written. Tap any card to edit it.',
    art:'<div class="qt qt-list">'+tourTypeRow('s-text',I.textGroup,'Text Group','Headings and supporting text')+tourTypeRow('s-audio',TOUR_ICON.music,'Audio Credit','Music, sound effects and audio assets')+tourTypeRow('s-image',TOUR_ICON.image,'Image Credit','Photographs, illustrations and diagrams')+tourTypeRow('s-video',TOUR_ICON.video,'Video Credit','Stock footage and video sources')+tourTypeRow('s-written',I.pencil,'Written Work Credit','Books, articles and licensed text sources')+'</div>'
  },
  {
    title:'Reorder, duplicate or delete',
    copy:'Drag a card by its handle to move it, or use the duplicate and delete buttons on any card.',
    art:'<div class="qt qt-credits"><div class="qt-credit qt-drag"><span class="qt-grip qt-grip-ring">'+I.grip+'</span><span class="qt-sprite s-audio">'+TOUR_ICON.music+'</span><span class="qt-credit-copy"><strong>Main Theme</strong><small>Jordan Reyes</small></span><span class="qt-credit-act">'+I.copy+'</span><span class="qt-credit-act">'+I.trash+'</span></div><div class="qt-credit"><span class="qt-grip">'+I.grip+'</span><span class="qt-sprite s-image">'+TOUR_ICON.image+'</span><span class="qt-credit-copy"><strong>Archival photograph</strong><small>Division Archive</small></span><span class="qt-credit-act">'+I.copy+'</span><span class="qt-credit-act">'+I.trash+'</span></div></div>'
  },
  {
    title:'Start from a preset',
    copy:'Tap the <strong>bookmark</strong> button in an editor to add a ready-made preset.',
    art:'<div class="qt qt-down"><span class="qt-iconbtn qt-ringed">'+I.bookmark+'</span><span class="qt-arrowdown">'+TOUR_ICON.arrowDown+'</span><div class="qt-card qt-preset-card"><div class="qt-card-head"><span class="qt-card-title">Apply preset</span><span class="qt-x">'+I.x+'</span></div><div class="qt-preset"><span class="qt-sprite s-text">'+I.textGroup+'</span><span class="qt-preset-copy"><strong>Acknowledgements</strong><small>Copyright, H1 and acknowledgement text</small></span></div><div class="qt-preset"><span class="qt-sprite qt-h2">H₂</span><span class="qt-preset-copy"><strong>Audio</strong><small>Audio section heading</small></span></div><div class="qt-card-actions"><span class="qt-btn qt-secondary qt-sm">Cancel</span></div></div></div>'
  },
  {
    title:'Find attribution',
    copy:'Tap the <strong>magnifier</strong> beside Track title, pick a result, then press <strong>Apply</strong> to auto-fill the credit.',
    art:'<div class="qt qt-attrib qt-down"><div class="qt-title-row"><span class="qt-token">Morning Light</span><span class="qt-iconbtn qt-magnify qt-ringed">'+TOUR_ICON.search+'</span></div><span class="qt-arrowdown">'+TOUR_ICON.arrowDown+'</span><div class="qt-card qt-attrib-card"><div class="qt-attrib-head"><span class="qt-attrib-title">Match attribution</span><span class="qt-select">Source '+I.chevronDown+'</span></div><div class="qt-search-row"><span class="qt-input">Title or MP3 filename</span><span class="qt-btn qt-primary qt-sm">Search</span></div><div class="qt-result"><span class="qt-badge">MUSIC</span><span class="qt-result-copy"><strong>Morning Light</strong><small>Studio Name · Music · 2:10</small></span><span class="qt-open">'+TOUR_ICON.external+'</span></div><div class="qt-attrib-actions"><span class="qt-btn qt-secondary qt-sm">Cancel</span><span class="qt-btn qt-primary qt-sm">Apply</span></div></div></div>'
  },
  {
    title:'Build Credits',
    copy:'Press <strong>Build Credits</strong> to create the composition, saved in a <strong>Credits</strong> folder in your After Effects project.',
    art:'<div class="qt qt-down"><span class="qt-btn qt-primary">Build Credits</span><span class="qt-arrowdown">'+TOUR_ICON.arrowDown+'</span><img class="qt-ae-shot" src="assets/tour/project-panel.png" alt=""></div>'
  },
  {
    title:'Update Credits',
    copy:'Once you have finished editing, press <strong>Update Credits</strong> to rebuild the composition with your changes.',
    art:'<div class="qt qt-update-single"><span class="qt-btn qt-primary">Update Credits</span></div>'
  },
  {
    title:'Make it yours',
    copy:'Open <strong>Settings</strong> for <strong>Appearance</strong> and <strong>Check for Updates</strong>. Replay this tour from here anytime.',
    art:'<img class="qt-shot" src="'+tourSettingsMenuSrc()+'" alt="">'
  }
];}
function renderQuickTour(){
  var dlg=$('tourDialog');if(!dlg)return;
  var steps=tourSteps(),i=tourStep,last=i===steps.length-1,s=steps[i];
  var dots='';for(var k=0;k<steps.length;k++)dots+='<span'+(k===i?' class="on"':'')+'></span>';
  var skip=last?'<span></span>':'<button type="button" class="secondary" data-tour-action="skip">Skip</button>';
  var back=i>0?'<button type="button" class="secondary" data-tour-action="back">Back</button>':'';
  var nextLabel=last?'Done':'Next';
  dlg.innerHTML='<div class="qt-modal"><div class="qt-head"><div class="qt-heading"><span class="qt-kicker">Quick tour · Step '+(i+1)+' of '+steps.length+'</span><h2 id="tourTitle">'+s.title+'</h2></div><button type="button" class="icon-button qt-close" data-tour-action="close" aria-label="Close quick tour">'+I.x+'</button></div><div class="qt-art">'+s.art+'</div><p class="qt-copy">'+s.copy+'</p><div class="qt-dots" aria-hidden="true">'+dots+'</div><div class="qt-actions">'+skip+'<div class="qt-nav">'+back+'<button type="button" class="primary qt-next" data-tour-action="next">'+nextLabel+'</button></div></div></div>';
}
function openQuickTour(){
  var dlg=$('tourDialog');if(!dlg)return;
  tourStep=0;renderQuickTour();
  if(!dlg.open){dlg.showModal();}
  var n=dlg.querySelector('.qt-next');if(n){try{n.focus()}catch(e){}}
}
function closeQuickTour(){
  var dlg=$('tourDialog');csbMarkTourSeen();
  if(dlg&&dlg.open)dlg.close();
}
function initQuickTour(){
  var dlg=$('tourDialog');if(!dlg||tourBound)return;tourBound=true;
  dlg.addEventListener('click',function(ev){
    var btn=ev.target&&ev.target.closest?ev.target.closest('[data-tour-action]'):null;if(!btn)return;
    var act=btn.getAttribute('data-tour-action'),steps=tourSteps();
    if(act==='next'){
      if(tourStep>=steps.length-1){closeQuickTour();return;}
      tourStep++;renderQuickTour();
      var n=dlg.querySelector('.qt-next');if(n){try{n.focus()}catch(e){}}
    }else if(act==='back'){
      if(tourStep<=0)return;
      tourStep--;renderQuickTour();
      var b=dlg.querySelector('[data-tour-action="back"]')||dlg.querySelector('.qt-next');if(b){try{b.focus()}catch(e){}}
    }else if(act==='skip'||act==='close'){closeQuickTour();}
  });
  dlg.addEventListener('close',function(){csbMarkTourSeen();});
  dlg.addEventListener('cancel',function(){csbMarkTourSeen();});
}
if($('settingsMenuTour')){$('settingsMenuTour').onclick=function(ev){ev.stopPropagation();closeSettingsMenu(false);openQuickTour();};}
initQuickTour();
if(!csbTourSeen())openQuickTour();
})();
