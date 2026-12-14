import { useMemo, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { sidebarForPath } from '../content/nav'

type Props = {
  query: string
}

export function Sidebar({ query }: Props) {
  const { pathname } = useLocation()
  const { title, groups } = useMemo(() => sidebarForPath(pathname), [pathname])
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  const q = query.trim().toLowerCase()

  return (
    <aside className="base-side">
      <div className="base-side__title">{title}</div>
      {groups.map((group) => {
        const items = q
          ? group.items.filter((i) => i.label.toLowerCase().includes(q))
          : group.items
        if (!items.length) return null
        const isCollapsed = collapsed[group.label]
        return (
          <div className="base-side__group" key={group.label}>
            <button
              type="button"
              className="base-side__group-btn"
              onClick={() =>
                setCollapsed((prev) => ({ ...prev, [group.label]: !prev[group.label] }))
              }
              aria-expanded={!isCollapsed}
            >
              <span>{group.label}</span>
              <span className="base-side__chev" aria-hidden>
                {isCollapsed ? '›' : '‹'}
              </span>
            </button>
            {!isCollapsed && (
              <div className="base-side__items">
                {items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/' || item.to === '/principles'}
                    className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </aside>
  )
}
