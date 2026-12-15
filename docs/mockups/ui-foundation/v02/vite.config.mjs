import { fileURLToPath } from 'node:url'

export default {
  resolve: {
    alias: {
      '@material/web': fileURLToPath(new URL('../../../../frontend/node_modules/@material/web', import.meta.url)),
    },
  },
}
