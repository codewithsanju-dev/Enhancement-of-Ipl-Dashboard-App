import {PieChart, Pie, Cell, Legend} from 'recharts'

const PieChartComponernt = props => {
  const {recentMatches} = props

  let won = 0
  let lost = 0
  let draw = 0

  recentMatches.forEach(match => {
    if (match.matchStatus === 'Won') {
      won += 1
    } else if (match.matchStatus === 'Lost') {
      lost += 1
    } else {
      draw += 1
    }
  })

  const data = [
    {name: 'Won', value: won},
    {name: 'Lost', value: lost},
    {name: 'Draw', value: draw},
  ]

  return (
    <div>
      {/* REMOVE ResponsiveContainer */}
      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          <Cell fill="#18ed66" />
          <Cell fill="#e31a1a" />
          <Cell fill="#ffffff" />
        </Pie>

        {/* MUST BE DIRECT CHILD */}
        <Legend />
      </PieChart>
    </div>
  )
}

export default PieChartComponernt
