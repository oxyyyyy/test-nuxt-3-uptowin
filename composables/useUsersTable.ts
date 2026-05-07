type SortBy = 'age' | 'createdAt' | null
type SortDirection = 'asc' | 'desc'

function parseIntOr(value: unknown, fallback: number) {
  const n = typeof value === 'string' ? Number.parseInt(value, 10) : NaN
  return Number.isFinite(n) ? n : fallback
}

function parseSortBy(value: unknown): SortBy {
  if (value === 'age' || value === 'createdAt') return value
  return null
}

function parseSortDirection(value: unknown): SortDirection {
  if (value === 'desc') return 'desc'
  return 'asc'
}

function asQueryString(value: unknown) {
  if (value === null || value === undefined) return undefined
  const s = String(value).trim()
  return s.length ? s : undefined
}

export function useUsersTable(users: Array<any>) {
  const route = useRoute()
  const router = useRouter()

  // filters
  const search = ref('')
  const role = ref<string | null>(null)

  // optional: debounced search for filtering
  const debouncedSearch = ref('')
  let debounceTimer: ReturnType<typeof setTimeout> | undefined

  // sorting
  const sortBy = ref<SortBy>(null)
  const sortDirection = ref<SortDirection>('asc')

  // pagination
  const page = ref(1)
  const perPage = ref(10)

  let syncingToQuery = false

  // init from query params (and restore on reload)
  const hydrateFromQuery = () => {
    const q = route.query

    const nextSearch = typeof q.search === 'string' ? q.search : ''
    if (search.value !== nextSearch) search.value = nextSearch
    // Ensure reload/URL-driven state applies immediately (debounce is for typing)
    if (debouncedSearch.value !== nextSearch) debouncedSearch.value = nextSearch

    const nextRole = typeof q.role === 'string' && q.role.length ? q.role : null
    if (role.value !== nextRole) role.value = nextRole

    const nextSortBy = parseSortBy(q.sortBy)
    const nextSortDir = parseSortDirection(q.sortDir)
    if (sortBy.value !== nextSortBy) sortBy.value = nextSortBy
    if (sortDirection.value !== nextSortDir) sortDirection.value = nextSortDir

    const nextPerPage = [10, 15, 20].includes(parseIntOr(q.perPage, 10))
      ? parseIntOr(q.perPage, 10)
      : 10
    if (perPage.value !== nextPerPage) perPage.value = nextPerPage

    const nextPage = Math.max(1, parseIntOr(q.page, 1))
    if (page.value !== nextPage) page.value = nextPage
  }

  hydrateFromQuery()

  watch(
    () => route.query,
    () => {
      if (syncingToQuery) return
      hydrateFromQuery()
    }
  )

  watch(
    search,
    (value) => {
      if (debounceTimer) clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => {
        debouncedSearch.value = value
      }, 300)
    },
    { flush: 'sync' }
  )

  const filteredUsers = computed(() => {
    const s = debouncedSearch.value.trim().toLowerCase()
    const r = role.value && role.value !== 'null' ? role.value : null

    return users.filter((u) => {
      if (r && u.role !== r) return false
      if (!s) return true
      return (
        String(u.name).toLowerCase().includes(s) ||
        String(u.email).toLowerCase().includes(s)
      )
    })
  })

  const sortedUsers = computed(() => {
    const list = [...filteredUsers.value]
    if (!sortBy.value) return list

    const dir = sortDirection.value === 'asc' ? 1 : -1
    const key = sortBy.value

    list.sort((a, b) => {
      if (key === 'age') return (a.age - b.age) * dir
      const at = new Date(a.createdAt).getTime()
      const bt = new Date(b.createdAt).getTime()
      return (at - bt) * dir
    })

    return list
  })

  const totalPages = computed(() => {
    const total = sortedUsers.value.length
    const size = perPage.value || 10
    return Math.max(1, Math.ceil(total / size))
  })

  const paginatedUsers = computed(() => {
    const p = Math.min(Math.max(1, page.value), totalPages.value)
    const start = (p - 1) * perPage.value
    return sortedUsers.value.slice(start, start + perPage.value)
  })

  // keep page valid when data changes
  watch(
    [totalPages, perPage],
    () => {
      if (page.value > totalPages.value) page.value = totalPages.value
      if (page.value < 1) page.value = 1
    },
    { flush: 'sync' }
  )

  // reset page when filters/sort/perPage change
  watch([debouncedSearch, role, sortBy, sortDirection, perPage], () => {
    page.value = 1
  })

  // sync state -> query params
  watch(
    [search, role, sortBy, sortDirection, page, perPage],
    () => {
      const nextQuery = {
        ...route.query,
        search: asQueryString(search.value),
        role: asQueryString(role.value && role.value !== 'null' ? role.value : null),
        sortBy: asQueryString(sortBy.value),
        sortDir: sortBy.value ? sortDirection.value : undefined,
        page: page.value !== 1 ? String(page.value) : undefined,
        perPage: perPage.value !== 10 ? String(perPage.value) : undefined,
      }

      syncingToQuery = true
      router
        .replace({ query: nextQuery })
        .finally(() => {
          queueMicrotask(() => {
            syncingToQuery = false
          })
        })
    },
    { deep: false }
  )

  return {
    search,
    role,
    sortBy,
    sortDirection,
    page,
    perPage,
    paginatedUsers,
    totalPages,
  }
}
