// Write your code here
// src/components/LatestMatch/index.js
import './index.css'

const LatestMatch = props => {
  const {latestMatch} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatch

  return (
    <div className="latest-match-card">
      <div className="latest-main">
        <div>
          <p className="team-name">{competingTeam}</p>
          <p className="match-date">{date}</p>
          <p className="match-venue">{venue}</p>
          <p className="match-result">{result}</p>
        </div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-team-logo"
        />
      </div>
      <hr className="separator" />
      <div className="latest-extra">
        <p className="label">First Innings</p>
        <p className="value">{firstInnings}</p>
        <p className="label">Second Innings</p>
        <p className="value">{secondInnings}</p>
        <p className="label">Man Of The Match</p>
        <p className="value">{manOfTheMatch}</p>
        <p className="label">Umpires</p>
        <p className="value">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
