import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ConfigErrorScreen } from './components/ConfigErrorScreen'
import { ErrorBoundary } from './components/ErrorBoundary'
import { setUpData } from './data'
import { installStaleDeployRecovery, markStartupSucceeded } from './lib/staleDeploy'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('index.html is missing <div id="root">')

installStaleDeployRecovery()
const dataSetup = await setUpData(import.meta.env)
if (dataSetup.ok) markStartupSucceeded()

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary>
      {dataSetup.ok ? (
        <App repository={dataSetup.repository} backend={dataSetup.backend} />
      ) : (
        <ConfigErrorScreen message={dataSetup.message} missing={dataSetup.missing} />
      )}
    </ErrorBoundary>
  </StrictMode>,
)
