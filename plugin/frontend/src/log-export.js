export function canDownloadLog(target=window){
 for(let frame=target;frame!==frame.top;frame=frame.parent){
  const container=frame.frameElement;
  if(!container||container.hasAttribute('sandbox')&&!container.sandbox?.contains('allow-downloads'))return false;
 }
 return true;
}
export async function saveLog(log,{target=window}={}){
 const filename='DPD_Plugin_'+new Date().toISOString().replace(/[:.]/g,'-')+'.log';
 const url=target.URL.createObjectURL(new target.Blob([log],{type:'text/plain;charset=utf-8'}));
 const a=target.document.createElement('a');a.href=url;a.download=filename;target.document.body.append(a);a.click();a.remove();
 target.setTimeout(()=>target.URL.revokeObjectURL(url),30000);
 return {kind:'download',filename};
}
export async function copyText(text,target=window){
 if(target.navigator.clipboard?.writeText){try{await target.navigator.clipboard.writeText(text);return;}catch(_){}}
 const area=target.document.createElement('textarea');area.value=text;area.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01';target.document.body.append(area);area.focus();area.select();
 let copied=false;try{copied=target.document.execCommand('copy');}finally{area.remove();}
 if(!copied)throw Error('Clipboard unavailable.');
}
