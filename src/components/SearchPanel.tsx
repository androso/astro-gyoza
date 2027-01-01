import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import searchStylesUrl from '@docsearch/css/dist/style.css?url'
import { searchPanelOpenAtom } from '@/store/searchPanel'

let searchStyles: { link: HTMLLinkElement; ready: Promise<void> } | undefined

function loadSearchStyles() {
  if (searchStyles?.link.parentNode === document.head) return searchStyles.ready

  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = searchStylesUrl
  const ready = new Promise<void>((resolve, reject) => {
    link.onload = () => resolve()
    link.onerror = () => {
      link.remove()
      reject(new Error('Search stylesheet could not load'))
    }
  })
  searchStyles = { link, ready }
  document.head.append(link)
  return ready
}

export function SearchPanel() {
  const [isOpen, setIsOpen] = useAtom(searchPanelOpenAtom)
  const [Modal, setModal] = useState<typeof import('./SearchModal').SearchModal>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat || event.isComposing) return

      const target = event.composedPath()[0]
      const isEditing = target instanceof HTMLElement &&
        (target.isContentEditable || /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(target.tagName))
      const isSearchShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'
      if (isSearchShortcut || (isOpen && event.key === 'Escape') || (!isOpen && !isEditing && event.key === '/')) {
        event.preventDefault()
        setIsOpen(!isOpen)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, setIsOpen])

  useEffect(() => {
    if (!isOpen || Modal) return

    let active = true
    setFailed(false)
    Promise.all([import('./SearchModal'), loadSearchStyles()]).then(
      ([{ SearchModal }]) => { if (active) setModal(() => SearchModal) },
      () => { if (active) setFailed(true) }
    )
    return () => { active = false }
  }, [isOpen, Modal])

  if (!isOpen) return null
  const onClose = () => setIsOpen(false)

  if (Modal) return <Modal onClose={onClose} />

  return (
    <div className="fixed top-20 right-4 z-20 rounded-lg bg-base p-4 shadow-lg">
      <span role="status">{failed ? 'Search could not load.' : 'Loading search…'}</span>
      <button className="ml-4 underline" type="button" onClick={onClose}>Dismiss</button>
    </div>
  )
}
