import { useAtom } from 'jotai'
import { searchPanelOpenAtom } from '@/store/searchPanel'
import appConfig from '@/config.json'
import { DocSearchModal, useDocSearchKeyboardEvents } from '@docsearch/react'
import '@docsearch/css/dist/style.css'
import { RootPortal } from './RootPortal'

const { appId, apiKey, indexName } = appConfig.docSearch
const isSearchConfigured = Boolean(appId.trim() && apiKey.trim() && indexName.trim())

export function SearchPanel() {
  const [isOpen, setIsOpen] = useAtom(searchPanelOpenAtom)

  const onOpen = () => {
    setIsOpen(true)
  }
  const onClose = () => {
    setIsOpen(false)
  }

  useDocSearchKeyboardEvents({
    isOpen,
    onOpen,
    onClose,
    isAskAiActive: false,
    onAskAiToggle: () => {},
  })

  return (
    isOpen && (
      <RootPortal>
        <DocSearchModal
          appId={isSearchConfigured ? appId : 'unconfigured'}
          apiKey={isSearchConfigured ? apiKey : 'unconfigured'}
          indices={[isSearchConfigured ? indexName : 'unconfigured']}
          transformSearchClient={
            isSearchConfigured
              ? undefined
              : (client) => ({ ...client, search: async () => ({ results: [] }) })
          }
          initialScrollY={window.scrollY}
          onClose={onClose}
        />
      </RootPortal>
    )
  )
}
