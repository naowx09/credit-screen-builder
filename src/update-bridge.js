/* Credit Screen Builder - Node update bridge (download / verify / save / launch helpers). */
(function(root){
  function create(options){
    options=options||{};
    function resolve(name){
      if(typeof options.resolveModule==='function'){try{return options.resolveModule(name)}catch(e){}return null}
      try{if(root.cep_node&&typeof root.cep_node.require==='function')return root.cep_node.require(name)}catch(e){}
      try{if(typeof require==='function')return require(name)}catch(e){}
      return null;
    }
    var https=resolve('https'),crypto=resolve('crypto'),fs=resolve('fs'),os=resolve('os'),path=resolve('path'),cp=resolve('child_process'),nodeUrl=resolve('url'),buffer=resolve('buffer');
    if(!https||!crypto||!fs||!os||!path||!cp||!nodeUrl||!buffer||!buffer.Buffer)throw new Error('The update runtime is unavailable. Fully quit and reopen After Effects, then try again.');
    var NodeBuffer=buffer.Buffer;
    var platform=options.platform||(typeof process!=='undefined'&&process.platform?process.platform:'');
    var isMac=platform==='darwin';
    var userAgent=options.userAgent||('CreditScreenBuilder/'+(options.version||'')+' (CEP)');
    var MAX_BYTES=options.maxBytes||40*1024*1024;
    var timeoutMs=options.timeoutMs||30000;
    function fetchBuffer(url,maxBytes,redirects){
      return new Promise(function(resolvePromise,reject){
        if(!/^https:\/\//i.test(String(url||''))){reject(new Error('The update download must use HTTPS.'));return}
        var request;
        try{
          request=https.get(url,{headers:{'User-Agent':userAgent,'Accept':'*/*'}},function(res){
            var status=res.statusCode||0,location=res.headers?res.headers.location:'';
            if(status>=300&&status<400&&location){
              res.resume();
              if(redirects>=5){reject(new Error('Too many update download redirects.'));return}
              var next='';
              try{next=(typeof URL==='function')?new URL(Array.isArray(location)?location[0]:location,url).toString():nodeUrl.resolve(url,Array.isArray(location)?location[0]:location)}catch(e){reject(new Error('Invalid update download redirect.'));return}
              if(!/^https:\/\//i.test(next)){reject(new Error('The update download must use HTTPS.'));return}
              fetchBuffer(next,maxBytes,redirects+1).then(resolvePromise,reject);return;
            }
            if(status<200||status>=300){res.resume();reject(new Error('The update download failed (HTTP '+status+').'));return}
            var total=0,chunks=[],failed=false;
            res.on('data',function(chunk){
              if(failed)return;
              total+=chunk.length;
              if(total>maxBytes){failed=true;res.destroy();reject(new Error('The update download is too large.'));return}
              chunks.push(chunk);
            });
            res.on('end',function(){if(!failed)resolvePromise(NodeBuffer.concat(chunks))});
            res.on('error',function(err){if(!failed){failed=true;reject(err)}});
          });
        }catch(err){reject(err);return}
        request.setTimeout(timeoutMs,function(){request.destroy(new Error('The update download timed out.'))});
        request.on('error',function(err){reject(err)});
      });
    }
    function launch(command,args,hideWindow){
      return new Promise(function(resolvePromise,reject){
        var child;
        try{
          child=cp.spawn(command,args,{detached:true,stdio:'ignore',windowsHide:hideWindow!==false});
        }catch(err){reject(err);return}
        var settled=false;
        if(typeof child.once==='function'){
          child.once('error',function(err){if(settled)return;settled=true;reject(new Error('Could not open the file: '+(err&&err.message?err.message:'unknown error')))});
          child.once('spawn',function(){if(settled)return;settled=true;try{if(typeof child.unref==='function')child.unref()}catch(e){}resolvePromise()});
        }else{resolvePromise()}
      });
    }
    // macOS `open` exits non-zero when no app can open the file, but the spawn event itself
    // still succeeds. Wait for exit so "Open Installer" never reports success when nothing launched.
    function launchMacOpen(args){
      return new Promise(function(resolvePromise,reject){
        var child;
        try{
          child=cp.spawn('open',args,{detached:true,stdio:'ignore',windowsHide:true});
        }catch(err){reject(new Error('Could not open the file: '+(err&&err.message?err.message:'unknown error')));return}
        var settled=false;
        function fail(message){if(settled)return;settled=true;reject(new Error(message))}
        function done(){if(settled)return;settled=true;try{if(typeof child.unref==='function')child.unref()}catch(e){}resolvePromise()}
        function onExit(code,signal){
          if(code===0){done();return}
          var reason=code===null&&signal?('terminated by '+signal):('exit code '+code);
          fail('Could not open the file with the installer ('+reason+').');
        }
        if(typeof child.once==='function'){
          child.once('error',function(err){fail('Could not open the file: '+(err&&err.message?err.message:'unknown error'))});
          child.once('exit',onExit);
        }else if(typeof child.on==='function'){
          child.on('error',function(err){fail('Could not open the file: '+(err&&err.message?err.message:'unknown error'))});
          child.on('exit',onExit);
        }else{resolvePromise()}
      });
    }
    function openMacFile(filePath){
      // First ask ZXP Installer by name so the update does not depend on the user's .zxp file association.
      return launchMacOpen(['-a','ZXP Installer',filePath]).catch(function(explicitErr){
        // Fall back to the system handler if ZXP Installer is installed elsewhere or another handler is configured.
        return launchMacOpen([filePath]).catch(function(){throw explicitErr});
      });
    }
    return {
      fetchBytes:function(url){return fetchBuffer(url,MAX_BYTES,0)},
      sha256Hex:function(bytes){return crypto.createHash('sha256').update(bytes).digest('hex')},
      saveDownload:function(fileName,bytes){
        var safeName=String(fileName||'CreditScreenBuilder-update.zxp').replace(/[^A-Za-z0-9._-]/g,'_');
        if(!/\.zxp$/i.test(safeName))safeName+='.zxp';
        var dirs=[];
        try{var home=os.homedir();if(home)dirs.push(path.join(home,'Downloads'))}catch(e){}
        dirs.push(os.tmpdir());
        var lastError=null;
        for(var i=0;i<dirs.length;i++){
          try{
            var dir=dirs[i];
            if(!fs.existsSync(dir))fs.mkdirSync(dir,{recursive:true});
            var target=path.join(dir,safeName);
            fs.writeFileSync(target,bytes);
            return Promise.resolve({path:target,fileName:safeName});
          }catch(err){lastError=err}
        }
        return Promise.reject(lastError||new Error('Could not save the update file.'));
      },
      openFile:function(filePath){return isMac?openMacFile(filePath):launch('cmd.exe',['/c','start','',filePath])},
      openUrl:function(url){return isMac?launch('open',[url]):launch('cmd.exe',['/c','start','',url])},
      revealFile:function(filePath){return isMac?launch('open',['-R',filePath]):launch('explorer.exe',[path.dirname(filePath)],false)},
      fileExists:function(filePath){try{return !!filePath&&fs.existsSync(filePath)}catch(e){return false}}
    };
  }
  root.CSBUpdateBridge={create:create};
})(typeof window!=='undefined'?window:globalThis);
