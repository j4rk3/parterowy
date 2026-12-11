import type { ReactElement } from 'react'
import type { Project } from '@/lib/projects'
import PlanViewer from '@/components/PlanViewer'

// Sekcje szczegółów projektu w trybie kafelkowym:
// sytuacja działki + minimalne wymiary, powierzchnia użytkowa + rzut parteru, co składa się na cenę.

type Icon = string | ReactElement

// Pralka (pomieszczenie gospodarcze): brak takiej emotki, więc własna ikonka w stylu emoji
function WashingMachineIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[1em] h-[1em]">
      <rect x="3" y="2" width="18" height="20" rx="2.5" fill="#f3f4f6" stroke="#6b7280" strokeWidth="1.3" />
      <line x1="3" y1="6.5" x2="21" y2="6.5" stroke="#6b7280" strokeWidth="1.1" />
      <circle cx="6.5" cy="4.3" r="0.9" fill="#6b7280" />
      <circle cx="9.3" cy="4.3" r="0.9" fill="#6b7280" />
      <rect x="14" y="3.5" width="4.5" height="1.6" rx="0.8" fill="#9ca3af" />
      <circle cx="12" cy="14" r="5.3" fill="#dbeafe" stroke="#6b7280" strokeWidth="1.3" />
      <path d="M7.6 14.6c1.4 1 2.9 1 4.4 0s3-1 4.4 0" fill="none" stroke="#60a5fa" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

// Szara ściana z gładzią (tynki)
function PlasterWallIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[1em] h-[1em]">
      <rect x="2" y="3" width="20" height="18" rx="2" fill="#9ca3af" />
      <path d="M5 8c2-1.2 4-1.2 6 0s4 1.2 6 0M5 13c2-1.2 4-1.2 6 0s4 1.2 6 0M5 18c2-1.2 4-1.2 6 0s4 1.2 6 0" fill="none" stroke="#d1d5db" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="2" y="3" width="20" height="18" rx="2" fill="none" stroke="#6b7280" strokeWidth="1" />
    </svg>
  )
}

// Posadzka betonowa: szara płyta z drobnym kruszywem
function ConcreteIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[1em] h-[1em]">
      <rect x="2" y="3" width="20" height="18" rx="2" fill="#a8a29e" stroke="#78716c" strokeWidth="1" />
      <circle cx="6" cy="7" r="0.9" fill="#78716c" />
      <circle cx="11" cy="9" r="0.7" fill="#d6d3d1" />
      <circle cx="17" cy="6.5" r="0.8" fill="#78716c" />
      <circle cx="8" cy="13" r="0.7" fill="#d6d3d1" />
      <circle cx="14" cy="14" r="0.9" fill="#78716c" />
      <circle cx="18.5" cy="11.5" r="0.7" fill="#d6d3d1" />
      <circle cx="5.5" cy="17.5" r="0.8" fill="#78716c" />
      <circle cx="11.5" cy="18" r="0.7" fill="#d6d3d1" />
      <circle cx="17.5" cy="17.5" r="0.8" fill="#78716c" />
    </svg>
  )
}

// Emotka dla pomieszczenia (kolejność ma znaczenie: bardziej szczegółowe najpierw)
const roomIcons: [string, Icon][] = [
  ['techniczne', '🧹'],
  ['gospodarcze', <WashingMachineIcon key="wm" />],
  ['pralnia', '🧺'],
  ['kotłownia', '🔥'],
  ['garaż', '🚗'],
  ['sypialnia', '🛏️'],
  ['łazienka', '🚿'],
  ['wc', '🚽'],
  ['kuchnia', '🍳'],
  ['kuchenn', '🍳'],
  ['salon', '🛋️'],
  ['pokój dzienny', '🛋️'],
  ['spiżarnia', '🥫'],
  ['wiatrołap', '🚪'],
  ['przedsionek', '🚪'],
  ['komunikacja', '🚶'],
]

// Emotka dla pozycji „Co składa się na cenę”
const constructionIcons: [string, Icon][] = [
  ['fundamenty', '🏗️'],
  ['ściany', '🧱'],
  ['strop', '🪵'],
  ['dach', '🏠'],
  ['okna', '🪟'],
  ['stolarka', '🚪'],
  ['tynki', <PlasterWallIcon key="pw" />],
  ['posadzki', <ConcreteIcon key="cc" />],
  ['instalacje', '🔌'],
  ['elewacja', '🎨'],
]

function iconFor(name: string, map: [string, Icon][], fallback: Icon) {
  const n = name.toLowerCase()
  return map.find(([key]) => n.includes(key))?.[1] ?? fallback
}

const heading = 'text-xs uppercase tracking-widest text-gray-400 mb-3'

function Emoji({ children }: { children: Icon }) {
  return (
    <span aria-hidden="true" className="text-2xl leading-none inline-flex">
      {children}
    </span>
  )
}

function RoomTiles({ project }: { project: Project }) {
  const groups =
    project.roomGroups && project.roomGroups.length > 0
      ? project.roomGroups.map((g, gi) => ({
          label: g.label,
          start: g.startIndex,
          end: project.roomGroups![gi + 1]?.startIndex ?? project.rooms.length,
        }))
      : [{ label: 'Powierzchnia użytkowa', start: 0, end: project.rooms.length }]

  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label}>
          <p className={heading}>{group.label}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {project.rooms.slice(group.start, group.end).map((room, ri) => {
              const i = group.start + ri
              return (
                <div
                  key={i}
                  className="bg-gray-50 rounded-xl p-3 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between">
                    <Emoji>{iconFor(room.name, roomIcons, '📐')}</Emoji>
                    <span className="text-[10px] text-gray-300">{i + 1}</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {room.area}
                    </div>
                    <div className="text-xs text-gray-400 leading-snug">
                      {room.name}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ProjectSpecs({ project }: { project: Project }) {
  return (
    <>
      {/* Sytuacja działki (lewo) + minimalne wymiary działki (prawo) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-10">
        <div>
          <p className={heading}>Sytuacja działki</p>
          <PlanViewer
            src={project.sitePlan}
            alt="Sytuacja działki"
            label="Sytuacja działki"
            tall
          />
        </div>
        <div className="md:self-center">
          <p className={heading}>Minimalne wymiary działki</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: '↔️', label: 'Min. szerokość', value: project.plotDimensions.width },
              { icon: '↕️', label: 'Min. długość', value: project.plotDimensions.length },
            ].map((t) => (
              <div
                key={t.label}
                className="bg-gray-50 rounded-xl p-3 flex flex-col gap-2"
              >
                <Emoji>{t.icon}</Emoji>
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {t.value}
                  </div>
                  <div className="text-xs text-gray-400">{t.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Powierzchnia użytkowa (lewo) + rzut parteru (prawo) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-10 items-start">
        <RoomTiles project={project} />
        <div className="md:sticky md:top-28">
          <p className={heading}>Rzut parteru</p>
          <PlanViewer
            src={project.floorPlan}
            alt="Rzut parteru"
            label="Rzut parteru"
            tall
          />
        </div>
      </div>

      {/* Co składa się na cenę */}
      <div className="mb-6 lg:mb-0">
        <p className={heading}>Co składa się na cenę</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {project.construction.map((item, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-4 flex gap-3">
              <Emoji>{iconFor(item.name, constructionIcons, '✅')}</Emoji>
              <div>
                <div className="text-sm font-medium text-gray-900 mb-0.5">
                  {item.name}
                </div>
                <div className="text-xs text-gray-500 leading-relaxed">
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
