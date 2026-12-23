import {createApp} from 'vue';
import App from './App.vue';
import {version} from '../package.json';
const embedded=window.self!==window.top;
const path=location.pathname.split('/').pop().replace(/\.html$/,'');
const context=window.DPDLaunch.entryContext(location.search,{embedded});
const view=context==='designer'?'compact':path==='simple'||window.DPDLaunch.entryView(location.search,{embedded})==='simple'?'simple':'advanced';
document.documentElement.dataset.view=view;
document.title=view==='compact'?'DPD - Plugin':'Disguise Playback Dashboard - '+view.charAt(0).toUpperCase()+view.slice(1)+' - Plugin';
function style(name){const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('assets/css/'+name+'?v='+version,document.baseURI).href;document.head.append(link);return new Promise((resolve,reject)=>{link.onload=resolve;link.onerror=()=>reject(Error('Stylesheet failed: '+link.href));});}
const sheets=view==='compact'?['compact.css','setup.css','diagnostics.css']:['dashboard.css',...(view==='simple'?['simple.css']:[]),'setup.css'];
Promise.all(sheets.map(style)).then(()=>{const app=createApp(App,{view,context});app.config.errorHandler=error=>{console.error(error);const node=document.createElement('pre');node.setAttribute('role','alert');node.textContent='DPD UI error: '+String(error);document.body.append(node);};app.mount('#app');}).catch(error=>{document.getElementById('app').textContent=String(error);});
