import { defineConfig } from 'vite'
import monkey from 'vite-plugin-monkey'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    monkey({
      entry: 'src/main.ts',
      userscript: {
        'name': {
          '': 'Mortal Killer Plus',
          'zh-CN': 'Mortal Killer Plus',
        },
        'description': {
          '': 'Mortal KillerDucky GUI+',
          'zh-CN': 'Mortal KillerDucky GUI+',
        },
        'namespace': 'mortal-killer-plus',
        'icon': 'https://mjai.ekyu.moe/favicon-32x32.png',
        'match': ['https://mjai.ekyu.moe/*'],
        'run-at': 'document-start',
      },
    }),
  ],
})
