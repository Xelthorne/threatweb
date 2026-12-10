import { useMemo, useState } from 'preact/hooks'
import {
  Badge,
  Button,
  Card,
  Input,
  Progress,
  Select,
  Tabs,
  ThemeProvider,
  Text,
  View,
} from '@rotur/ui'

const indicators = [
  {
    value: '185.220.101.42',
    type: 'IPv4',
    verdict: 'malicious',
    confidence: 96,
    sightings: 148,
    source: 'Community sensor network',
  },
  {
    value: 'cdn-update-check.net',
    type: 'Domain',
    verdict: 'suspicious',
    confidence: 82,
    sightings: 37,
    source: 'Passive DNS',
  },
  {
    value: 'a7d09f6b2c4e11b5d8a9c3f1e7b4d6a2',
    type: 'SHA-256',
    verdict: 'malicious',
    confidence: 91,
    sightings: 63,
    source: 'Malware sandbox',
  },
  {
    value: 'hxxps://status-sync[.]example/a.zip',
    type: 'URL',
    verdict: 'unknown',
    confidence: 54,
    sightings: 8,
    source: 'Email telemetry',
  },
]

const activity = [
  ['14:32', 'DNS beacon observed', 'cdn-update-check.net', 'high'],
  ['14:18', 'IOC added to campaign', '185.220.101.42', 'critical'],
  ['13:55', 'Sandbox execution completed', 'a7d09f...', 'high'],
  ['13:21', 'Email attachment quarantined', 'a.zip', 'medium'],
]

export function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const visibleIndicators = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return indicators.filter((indicator) => {
      const matchesQuery = !normalized || indicator.value.toLowerCase().includes(normalized)
      const matchesFilter = filter === 'all' || indicator.verdict === filter
      return matchesQuery && matchesFilter
    })
  }, [query, filter])

  return (
    <ThemeProvider theme="dark">
      <View className="shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">X</div>
            <div>
              <strong>XELTHORNE</strong>
              <span>THREAT INTELLIGENCE</span>
            </div>
          </div>

          <nav aria-label="Primary navigation">
            <button className="nav-item active"><span>⌂</span> Overview</button>
            <button className="nav-item"><span>◎</span> Investigate</button>
            <button className="nav-item"><span>◇</span> Campaigns</button>
            <button className="nav-item"><span>≡</span> Indicators</button>
            <button className="nav-item"><span>⌁</span> Detections</button>
          </nav>

          <div className="sidebar-foot">
            <div className="status-dot" />
            <div>
              <strong>Systems operational</strong>
              <span>Sensor network connected</span>
            </div>
          </div>
        </aside>

        <main className="main">
          <header className="topbar">
            <div>
              <Text as="h1">Threat analysis</Text>
              <Text className="subtitle">Current operational overview</Text>
            </div>
            <div className="top-actions">
              <Button variant="secondary">Export report</Button>
              <Button variant="primary">New investigation</Button>
            </div>
          </header>

          <section className="metric-grid" aria-label="Threat metrics">
            <Card className="metric-card">
              <span class="metric-label">Active indicators</span>
              <strong>1,284</strong>
              <span class="metric-change positive">↗ 12.4% today</span>
            </Card>
            <Card className="metric-card">
              <span class="metric-label">Active campaigns</span>
              <strong>18</strong>
              <span class="metric-change negative">↗ 3 require review</span>
            </Card>
            <Card className="metric-card">
              <span class="metric-label">Detection coverage</span>
              <strong>87%</strong>
              <Progress value={87} />
            </Card>
            <Card className="metric-card">
              <span class="metric-label">Avg. confidence</span>
              <strong>84.6</strong>
              <span class="metric-change positive">High reliability</span>
            </Card>
          </section>

          <section className="workspace-grid">
            <Card className="panel investigations">
              <div className="panel-head">
                <div>
                  <Text as="h2">Recent investigations</Text>
                  <Text className="muted">Prioritized intelligence activity</Text>
                </div>
                <Tabs
                  options={['All', 'Critical', 'In progress']}
                  value="All"
                  onChange={() => undefined}
                />
              </div>

              <div className="activity-list">
                {activity.map(([time, title, subject, severity]) => (
                  <div className="activity-row" key={`${time}-${title}`}>
                    <span className="activity-time">{time}</span>
                    <span className={`severity severity-${severity}`} />
                    <div>
                      <strong>{title}</strong>
                      <span>{subject}</span>
                    </div>
                    <Badge tone={severity === 'critical' ? 'danger' : 'neutral'}>{severity}</Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="panel risk-panel">
              <Text as="h2">Risk distribution</Text>
              <div className="risk-ring">
                <div>
                  <strong>18</strong>
                  <span>active</span>
                </div>
              </div>
              <div className="risk-legend">
                <div><span className="legend-dot critical" /> Critical <strong>4</strong></div>
                <div><span className="legend-dot high" /> High <strong>7</strong></div>
                <div><span className="legend-dot medium" /> Medium <strong>5</strong></div>
                <div><span className="legend-dot low" /> Low <strong>2</strong></div>
              </div>
            </Card>
          </section>

          <Card className="panel indicator-panel">
            <div className="panel-head indicator-head">
              <div>
                <Text as="h2">Indicator intelligence</Text>
                <Text className="muted">Searchable, enriched indicators</Text>
              </div>
              <div className="filters">
                <Input
                  aria-label="Search indicators"
                  placeholder="Search value, hash, or domain"
                  value={query}
                  onInput={(event) => setQuery((event.target as HTMLInputElement).value)}
                />
                <Select
                  aria-label="Filter verdict"
                  value={filter}
                  onChange={(event) => setFilter((event.target as HTMLSelectElement).value)}
                  options={[
                    { label: 'All verdicts', value: 'all' },
                    { label: 'Malicious', value: 'malicious' },
                    { label: 'Suspicious', value: 'suspicious' },
                    { label: 'Unknown', value: 'unknown' },
                  ]}
                />
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Indicator</th><th>Type</th><th>Verdict</th><th>Confidence</th><th>Sightings</th><th>Source</th></tr>
                </thead>
                <tbody>
                  {visibleIndicators.map((indicator) => (
                    <tr key={indicator.value}>
                      <td><code>{indicator.value}</code></td>
                      <td>{indicator.type}</td>
                      <td><Badge tone={indicator.verdict === 'malicious' ? 'danger' : indicator.verdict === 'suspicious' ? 'warning' : 'neutral'}>{indicator.verdict}</Badge></td>
                      <td><div className="confidence"><Progress value={indicator.confidence} /><span>{indicator.confidence}%</span></div></td>
                      <td>{indicator.sightings}</td>
                      <td>{indicator.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {visibleIndicators.length === 0 && <div className="empty-state">No matching indicators.</div>}
            </div>
          </Card>
        </main>
      </View>
    </ThemeProvider>
  )
}
