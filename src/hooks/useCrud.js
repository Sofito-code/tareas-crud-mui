// hooks/useCrud.js
// Un CRUD en memoria cuyos datos iniciales llegan mediante fetch.
// Hoy fetch lee un archivo .json; mañana puede leer una API cambiando la URL.
import { useCallback, useEffect, useState } from 'react'

export function useCrud(url) {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

     // READ → GET /tasks (reutilizable: carga inicial y refresco tras cada cambio)
    const fetchItems = useCallback(async (signal) => {
        const res = await fetch(url, { signal })
        if (!res.ok) throw new Error(`Could not load ${url} (${res.status})`)

        const data = await res.json()
        setItems(data.data)
    }, [url])

    // Carga inicial
    useEffect(() => {
        const control = new AbortController()

        async function load() {
            try {
                setLoading(true)
                setError(null)
                await fetchItems(control.signal)
            } catch (e) {
                if (e.name !== 'AbortError') setError(e.message)
            } finally {
                if (!control.signal.aborted) setLoading(false)
            }
        }

        load()
        return () => control.abort()
    }, [fetchItems])

     // CREATE → POST /tasks
    const create = async (newItem) => {
        try {
            setError(null)
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newItem),
            })
            if (!res.ok) throw new Error(`Error ${res.status} al crear`)

            await fetchItems() // refresca la lista desde el servidor
        } catch (e) {
            setError(e.message)
        }
    }

    // UPDATE → PUT /tasks/:id
    const update = async (id, changes) => {
        try {
            setError(null)
            const res = await fetch(`${url}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(changes),
            })
            if (!res.ok) throw new Error(`Error ${res.status} al actualizar`)

            await fetchItems()
        } catch (e) {
            setError(e.message)
        }
    }

    // DELETE → DELETE /tasks/:id
    const remove = async (id) => {
        try {
            setError(null)
            const res = await fetch(`${url}/${id}`, { method: 'DELETE' })
            if (!res.ok) throw new Error(`Error ${res.status} al eliminar`)

            await fetchItems()
        } catch (e) {
            setError(e.message)
        }
    }

    return { items, create, update, remove, loading, error }
}
