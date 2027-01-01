import { atom } from 'jotai'
import { docSearch } from '@/config.json'

export const isSearchConfigured = Boolean(
  docSearch.appId.trim() && docSearch.apiKey.trim() && docSearch.indexName.trim()
)
export const searchPanelOpenAtom = atom(false)
