import { isSearchConfigured, searchPanelOpenAtom } from '@/store/searchPanel'
import { useSetAtom } from 'jotai'

export function SearchButton() {
  const setSearchPanelOpen = useSetAtom(searchPanelOpenAtom)

  if (!isSearchConfigured) return null

  return (
    <button
      className="size-9 rounded-full shadow-lg shadow-zinc-800/5 border border-zinc-200 dark:border-zinc-700 bg-white/50 dark:bg-zinc-800/50 backdrop-blur-sm"
      type="button"
      aria-label="Search"
      aria-keyshortcuts="Control+k Meta+k /"
      onClick={() => setSearchPanelOpen(true)}
    >
      <i className="iconfont icon-search"></i>
    </button>
  )
}
