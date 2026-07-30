import './App.css'

function App() {
  return (
    <main className="container py-5">
      <section className="row align-items-center g-4">
        <div className="col-lg-7">
          <p className="text-uppercase fw-semibold text-primary mb-3">OctoFit Tracker</p>
          <h1 className="display-4 fw-bold mb-3">Modern fitness tracking for teams and individuals</h1>
          <p className="lead text-muted mb-4">
            Log workouts, build healthy habits, and compete on leaderboards with a polished multi-tier experience.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <a className="btn btn-primary btn-lg" href="https://vite.dev/" target="_blank" rel="noreferrer">Explore the app</a>
            <a className="btn btn-outline-secondary btn-lg" href="https://react.dev/" target="_blank" rel="noreferrer">Learn React 19</a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 p-4">
            <h2 className="h4 mb-3">What’s included</h2>
            <ul className="list-group list-group-flush">
              <li className="list-group-item px-0">Activity logging and summaries</li>
              <li className="list-group-item px-0">Team management and leaderboards</li>
              <li className="list-group-item px-0">Personalized workout recommendations</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
