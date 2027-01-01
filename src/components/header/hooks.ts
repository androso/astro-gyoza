import { createStore, useStore, type Atom } from 'jotai'
import { useCallback, useSyncExternalStore } from 'react'
import {
  pathNameAtom,
  metaTitleAtom,
  metaDescriptionAtom,
  metaSlugAtom,
  hasMetaInfoAtom,
} from '@/store/metaInfo'
import { pageScrollLocationAtom, pageScrollDirectionAtom } from '@/store/scrollInfo'
import { isMobileAtom } from '@/store/viewport'
import { floor } from 'lodash-es'

const threshold = 50
const headerServerStore = createStore()

function useHeaderAtomValue<Value>(atom: Atom<Value>) {
  const store = useStore()
  const subscribe = useCallback((listener: () => void) => store.sub(atom, listener), [store, atom])

  return useSyncExternalStore(
    subscribe,
    () => store.get(atom),
    () => headerServerStore.get(atom),
  )
}

export function useHeaderBgOpacity() {
  const scrollY = useHeaderAtomValue(pageScrollLocationAtom)
  if (scrollY >= threshold) {
    return 1
  } else {
    return floor(scrollY / threshold, 2)
  }
}

export function useHasMetaInfo() {
  return useHeaderAtomValue(hasMetaInfoAtom)
}

export function useShouldHeaderMenuBgShow() {
  const scrollY = useHeaderAtomValue(pageScrollLocationAtom)
  return scrollY < threshold
}

export function useIsMobile() {
  return useHeaderAtomValue(isMobileAtom)
}

export function useShouldHeaderMetaShow() {
  const hasMetaInfo = useHasMetaInfo()
  const scrollY = useHeaderAtomValue(pageScrollLocationAtom)

  return hasMetaInfo && scrollY >= threshold
}

export function useHeaderMetaInfo() {
  const title = useHeaderAtomValue(metaTitleAtom)
  const description = useHeaderAtomValue(metaDescriptionAtom)
  const slug = useHeaderAtomValue(metaSlugAtom)

  return {
    title,
    description,
    slug,
  }
}

export function usePathName() {
  return useHeaderAtomValue(pathNameAtom)
}

export function useShouldAccessibleMenuShow() {
  const scrollY = useHeaderAtomValue(pageScrollLocationAtom)
  const scrollDirection = useHeaderAtomValue(pageScrollDirectionAtom)
  const hasMetaInfo = useHasMetaInfo()

  return hasMetaInfo && scrollY >= 400 && scrollDirection === 'up'
}
