import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { installSiteAnalytics } from './analytics/siteAnalytics'
import './styles.css'

installSiteAnalytics()

const rootEl = document.getElementById('root')
if (!rootEl) {
  throw new Error('缺少 #root 挂载节点，请检查 index.html')
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
