import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';
import manifest from './package.json';
export default defineConfig({
 base:'./',define:{__VUE_OPTIONS_API__:false,__VUE_PROD_DEVTOOLS__:false,__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:false},plugins:[vue({template:{transformAssetUrls:false}})],
 build:{outDir:'../DPD/assets/js',emptyOutDir:false,target:'es2020',minify:true,
  rollupOptions:{input:'src/main.js',output:{banner:'/*! DPD Plugin '+manifest.version+' */',entryFileNames:'app.js',assetFileNames:'[name][extname]',chunkFileNames:'[name]-[hash].js'}}}
});
