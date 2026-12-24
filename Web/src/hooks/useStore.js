import { useState } from 'react'
import { getStore, saveStore } from '../api/hew.api'

export function useStore() {
  const [store, setStore] = useState(getStore)
  const update = (changes) => {
    const next = { ...store, ...changes }
    saveStore(next)
    setStore(next)
  }
  const nameOf = (id) => store.hews.find((h) => h.id === id)?.name || id
  // replace the item with the same id, or add it
  const upsert = (key, item) => update({
    [key]: store[key].some((x) => x.id === item.id)
      ? store[key].map((x) => (x.id === item.id ? item : x))
      : [item, ...store[key]],
  })
  return { store, update, upsert, nameOf }
}
