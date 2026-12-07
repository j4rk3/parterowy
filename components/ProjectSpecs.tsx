import type { Project } from '@/lib/projects'
import PlanViewer from '@/components/PlanViewer'

// Sekcje szczegółów projektu w trybie kafelkowym:
// sytuacja działki + minimalne wymiary, powierzchnia użytkowa + rzut parteru, co składa się na cenę.

// Emotka dla pomieszczenia (kolejność ma znaczenie: bardziej szczegółowe najpierw)
const roomIcons: [string, string][] = [
  ['techniczne', '🧹'],
  ['pralnia', '🧺'],
  ['gospodarcze', '🧹'],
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
const constructionIcons: [string, string][] = [
  ['fundamenty', '🏗️'],
  ['ściany', '🧱'],
  ['strop', '🪵'],
  ['dach', '🏠'],
  ['okna', '🪟'],
  ['stolarka', '🚪'],
  ['tynki', '🖌️'],
  ['posadzki', '🟫'],
  ['instalacje', '🔌'],
  ['elewacja', '🎨'],
]

function iconFor(name: string, map: [string, string][], fallback: string) {
  const n = name.toLowerCase()
  return map.find(([key]) => n.includes(key))?.[1] ?? fallback
}

const heading = 'text-xs uppercase tracking-widest text-gray-400 mb-3'

function Emoji({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className="text-2xl leading-none">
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
        <div className="md:sticky md:top-24">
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
      <div className="mb-6 lg:mb-10">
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
