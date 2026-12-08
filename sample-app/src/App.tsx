// STEP 4: App is now just a tiny "router". The sections that used to live here
// were moved into components/ and pages/ (see course Module 13, "Refactoring").
import type { BookingRepository } from './data/bookingRepository'
import type { DataBackend } from './lib/config'
import { AnatomyPage } from './pages/AnatomyPage'
import { HomePage } from './pages/HomePage'

interface AppProps {
  repository: BookingRepository
  backend: DataBackend
}

export default function App({ repository, backend }: AppProps) {
  // Two pages do not need a routing library yet (YAGNI). Add one when you have five.
  if (window.location.pathname === '/anatomy') return <AnatomyPage />
  return <HomePage repository={repository} backend={backend} />
}
