import { Clock, MapPin } from "lucide-react"

type AgendaItem = {
  time?: string
  title: string
  details?: string[]
  location?: string
  kind?: "session" | "break" | "feature" | "ceremony"
}

type AgendaDay = {
  label: string
  date: string
  items: AgendaItem[]
}

const agenda: AgendaDay[] = [
  {
    label: "Day 1",
    date: "Wednesday, November 4th 2026",
    items: [
      { time: "10:00am – 10:45am", title: "Registration & Guest Welcome", kind: "feature" },
      {
        time: "11:00am – 11:45am",
        title: "Session 1: Power Generation",
        kind: "session",
        details: [
          "Renewable technologies",
          "Advanced nuclear (SMRs, fusion research)",
          "Next-Gen turbine and generator innovation",
        ],
      },
      { time: "11:45am – 12:00pm", title: "Refreshments", kind: "break" },
      {
        time: "12:00pm – 12:45pm",
        title: "Session 2: Power Distribution",
        kind: "session",
        details: [
          "Smart grids & decentralized energy systems",
          "HVDC transmission and grid modernization",
          "AI-driven load balancing and grid resilience",
          "Rural and remote electrification strategies",
        ],
      },
      { time: "12:45pm – 1:45pm", title: "Lunch", kind: "break" },
      {
        time: "2:00pm – 2:45pm",
        title: "Session 3: Power Storage",
        kind: "session",
        details: [
          "Grid-scale battery systems",
          "Hydrogen energy storage",
          "Emerging storage tech (solid-state, gravity storage)",
          "Integration with renewable generation",
        ],
      },
      {
        time: "3:00pm – 5:00pm",
        title: "Afternoon Program",
        kind: "feature",
        details: [
          "Niagara Parks Power Station Tour",
          "Energy Future Innovation Award Finalists Presentations",
          "Power of Niagara Book Presentation",
        ],
      },
      {
        time: "6:00pm – 6:30pm",
        title: "Opening Ceremony Guest Welcome",
        kind: "ceremony",
        location: "Niagara Parks Table Rock",
      },
      {
        time: "6:30pm – 7:30pm",
        title: "Opening Ceremony — Welcome Speeches and Keynote Speaker",
        kind: "ceremony",
        location: "Niagara Parks Table Rock",
      },
      {
        time: "7:30pm – 9:00pm",
        title: "Celebrate Energy, Frequency & Vibration",
        kind: "ceremony",
        location: "Niagara Parks Table Rock",
      },
    ],
  },
  {
    label: "Day 2",
    date: "Thursday, November 5th 2026",
    items: [
      {
        time: "9:30am – 11:00am",
        title: "Session 4: Environmental Science",
        kind: "session",
        details: [
          "Energy systems impact on environment",
          "Lifecycle analysis of energy technologies",
          "Water-energy nexus (critical for Niagara region)",
          "Biodiversity and land-use considerations",
        ],
      },
      { time: "11:00am – 11:30am", title: "Refreshments", kind: "break" },
      {
        time: "11:30am – 1:00pm",
        title: "Session 5: 22nd Century Energy Mix",
        kind: "session",
        details: [
          "Balancing fossil fuels, renewables, and nuclear",
          "Energy transition strategies across countries",
          "Electrification of transportation and industry",
          "Role of carbon capture and offsets",
        ],
      },
      { time: "1:00pm – 2:00pm", title: "Lunch", kind: "break" },
      {
        time: "2:00pm – 3:30pm",
        title: "Session 6: Opportunities & Projects",
        kind: "session",
        details: [
          "Capital in large energy projects",
          "Government incentives",
          "Energy infrastructure financial models",
          "Startup & innovation emerging trends",
        ],
      },
      { time: "3:30pm – 4:30pm", title: "Energy Future Innovation Award Showcases", kind: "feature" },
      { time: "4:30pm – 6:00pm", title: "Break", kind: "break" },
      {
        time: "6:30pm – 10:00pm",
        title: "Evening Networking Event — Niagara Food & Wine",
        kind: "ceremony",
      },
    ],
  },
  {
    label: "Day 3",
    date: "Friday, November 6th 2026",
    items: [
      {
        time: "10:00am – 10:45am",
        title: "Session 7: Government, Energy, Policy & Public Relations — Part One",
        kind: "session",
        details: [
          "Energy policy and regulation",
          "Cross-border energy cooperation: Canada–US, Europe–Africa",
          "Permitting and infrastructure challenges",
          "Public-private partnerships",
        ],
      },
      { time: "10:45am – 11:00am", title: "Refreshments", kind: "break" },
      {
        time: "11:00am – 11:45am",
        title: "Session 7: Government, Energy, Policy & Public Relations — Part Two",
        kind: "session",
        details: [
          "Energy policy and regulation",
          "Cross-border energy cooperation: Canada–US, Europe–Africa",
          "Permitting and infrastructure challenges",
          "Public-private partnerships",
        ],
      },
      { time: "11:45am – 1:00pm", title: "Lunch", kind: "break" },
      {
        time: "1:00pm – 1:45pm",
        title: "Session 8: Education & Workforce",
        kind: "session",
        details: [
          "Workforce development for energy sectors",
          "Education initiatives & industry collaboration",
          "Energy literacy campaigns",
        ],
      },
      {
        time: "2:00pm – 5:00pm",
        title: "Afternoon Program",
        kind: "feature",
        details: [
          "Experience Niagara Parks Attractions — Power Station, Table Rock, Niagara Takes Flight",
          "Energy Future Innovation Award Control Room Final Presentations",
        ],
      },
      {
        time: "5:30pm – 8:30pm",
        title: "Closing Ceremony",
        kind: "ceremony",
        location: "Niagara Parks Power Station",
        details: [
          "Keynote Speaker",
          "Future of Innovation Award presented by Tesla Energy Institute",
          "Scholarship Awards presented by Tesla Energy Institute",
        ],
      },
    ],
  },
]

export function ConferenceAgenda() {
  return (
    <div className="mt-4">
      <p className="text-sm tracking-wider uppercase text-primary mb-8">Conference Agenda</p>

      <div className="space-y-12">
        {agenda.map((day) => (
          <div key={day.label}>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border pb-4 mb-6">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">{day.label}</h3>
              <p className="text-lg text-muted-foreground">{day.date}</p>
            </div>

            <ol className="space-y-6">
              {day.items.map((item, index) => (
                <li
                  key={`${day.label}-${index}`}
                  className="grid md:grid-cols-[200px_1fr] gap-2 md:gap-6"
                >
                  <div className="flex items-center gap-2 text-sm font-medium text-primary md:pt-0.5">
                    <Clock className="w-4 h-4 flex-shrink-0" />
                    <span>{item.time}</span>
                  </div>
                  <div>
                    <p
                      className={
                        item.kind === "break"
                          ? "text-sm tracking-wider uppercase text-muted-foreground"
                          : "text-base md:text-lg font-semibold text-foreground"
                      }
                    >
                      {item.title}
                    </p>
                    {item.location && (
                      <p className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </p>
                    )}
                    {item.details && (
                      <ul className="mt-3 space-y-2">
                        {item.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-3 text-muted-foreground">
                            <span className="w-1.5 h-1.5 bg-primary mt-2 flex-shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  )
}
