import {pythonJsonExpression,pythonBuiltins} from './python-data.js';

export function mediaFilesScript(clips){
 const payload=pythonJsonExpression({purpose:'dpd-visible-media-files',clips});
 return `${pythonBuiltins}import json
payload = ${payload}
rows = []
for request in payload['clips']:
    try:
        clip = UidManager.get().getResource(dpd_builtins.int(request['uid']))
        if clip is None or clip.isVideoIn or str(clip.enabledVersion) != request['version']:
            continue
        asset = clip.file
        if asset is None:
            continue
        files = set()
        for fragment in asset.fragments:
            if fragment.enabled and not fragment.isFrameReplacement and str(fragment.version) == request['version']:
                for proxy in fragment.proxies:
                    path = str(proxy.path)
                    if path and not path.lower().endswith('.apx'):
                        files.add(path.replace(chr(92), '/').split('/')[-1])
                    if len(files) > 1:
                        break
            if len(files) > 1:
                break
        rows.append({'uid': request['uid'], 'version': request['version'], 'files': sorted(files)})
    except Exception:
        continue
return rows`;
}

export function visibleVideoClips(snapshot,store,uidKey){
 if(store.stream_errors.media_versions)return [];
 const rows=[...(snapshot.main.active||[]),snapshot.main.next,...(snapshot.aux.active||[])];
 const clips=new Map();
 for(const row of rows){
  const uid=uidKey(row?.mediaUid??row?.mediaResource);
  const version=store.media_versions_by_uid[uid]?.version;
  if(!/^\d{1,20}$/.test(uid)||BigInt(uid)>18446744073709551615n)continue;
  if(typeof version!=='string'||version.length>32||!/^[0-9][A-Za-z0-9]*(?:\.[A-Za-z0-9]+)*(?![\s\S])/.test(version))continue;
  clips.set(uid,{uid,version});
 }
 return [...clips.values()];
}
