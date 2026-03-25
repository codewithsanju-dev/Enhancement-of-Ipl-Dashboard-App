/* eslint-disable react/no-unknown-property */
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import {PieChart, Pie, Cell, Legend} from 'recharts'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {matchesData: {}, isLoading: true}

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: {
        umpires: data.latest_match_details.umpires,
        result: data.latest_match_details.result,
        manOfTheMatch: data.latest_match_details.man_of_the_match,
        id: data.latest_match_details.id,
        date: data.latest_match_details.date,
        venue: data.latest_match_details.venue,
        competingTeam: data.latest_match_details.competing_team,
        competingTeamLogo: data.latest_match_details.competing_team_logo,
        firstInnings: data.latest_match_details.first_innings,
        secondInnings: data.latest_match_details.second_innings,
        matchStatus: data.latest_match_details.match_status,
      },
      recentMatches: data.recent_matches.map(eachMatch => ({
        id: eachMatch.id,
        competingTeam: eachMatch.competing_team,
        competingTeamLogo: eachMatch.competing_team_logo,
        result: eachMatch.result,
        matchStatus: eachMatch.match_status,
      })),
    }

    this.setState({matchesData: formattedData, isLoading: false})
  }

  renderLoader = () => (
    <div testid="loader" className="loader-container">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderTeamMatches = () => {
    const {matchesData} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = matchesData

    // ✅ Calculate stats
    const won = recentMatches.filter(m => m.matchStatus === 'Won').length
    const lost = recentMatches.filter(m => m.matchStatus === 'Lost').length
    const draw = recentMatches.filter(
      m => m.matchStatus !== 'Won' && m.matchStatus !== 'Lost',
    ).length

    const pieData = [
      {name: 'Won', value: won},
      {name: 'Lost', value: lost},
      {name: 'Draw', value: draw},
    ]

    return (
      <div className="team-matches-responsive-container">
        {/* ✅ Back Button */}
        <Link to="/">
          <button type="button">Back</button>
        </Link>

        {/* ✅ Banner */}
        <img src={teamBannerUrl} alt="team banner" />

        {/* ✅ Latest Match */}
        <LatestMatch latestMatchDetails={latestMatchDetails} />

        {/* ✅ PIE CHART */}
        <div>
          <PieChart width={400} height={300}>
            <Pie
              data={pieData}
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

            {/* ✅ IMPORTANT */}
            <Legend />
          </PieChart>
        </div>

        {/* ✅ Recent Matches */}
        <ul>
          {recentMatches.map(eachMatch => (
            <MatchCard key={eachMatch.id} matchData={eachMatch} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <div className="team-matches-container">
        {isLoading ? this.renderLoader() : this.renderTeamMatches()}
      </div>
    )
  }
}

export default TeamMatches
