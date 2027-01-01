import { DocSearchModal } from '@docsearch/react'
import { docSearch } from '@/config.json'
import { RootPortal } from './RootPortal'

export function SearchModal({ onClose }: { onClose: () => void }) {
  return (
    <RootPortal>
      <DocSearchModal
        appId={docSearch.appId}
        apiKey={docSearch.apiKey}
        indices={[docSearch.indexName]}
        initialScrollY={window.scrollY}
        onClose={onClose}
      />
    </RootPortal>
  )
}
