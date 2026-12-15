import { styles as typescaleStyles } from '@material/web/typography/md-typescale-styles.js'
import { createApp } from 'vue'
import App from './App.vue'
import './styles.scss'

document.adoptedStyleSheets.push(typescaleStyles.styleSheet!)

createApp(App).mount('#app')
