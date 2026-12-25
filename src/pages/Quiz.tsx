import type { ScreenState } from '../screenState'
import { findQuestion, topics } from '../quizData'

type Props = { screen: ScreenState; connected: boolean; onNavigate: (path: string) => void }

export function Quiz({ screen, connected, onNavigate }: Props) {
  const current = screen.questionId ? findQuestion(screen.questionId) : null
  return (
    <main className="display-page">
      <header className="display-header">
        <a className="wordmark" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}><span className="wordmark-mark">V</span><span>VITTA BIT<br />OF FUN</span></a>
        <div className="display-header-right"><span className="round-label">A LITTLE FRIENDLY COMPETITION</span><span className={`connection ${connected ? 'is-connected' : ''}`}><i />{connected ? 'LIVE' : 'CONNECTING'}</span><a className="host-link" href="/controller" onClick={(event) => { event.preventDefault(); onNavigate('/controller') }}>HOST REMOTE ↗</a></div>
      </header>
      {screen.screen === 'question' && current ? <section className="question-stage">
        <div className="question-topline"><span className={`topic-tag ${current.topic.color}`}><span>{current.topic.icon}</span>{current.topic.name}</span><span className="question-number">YOUR QUESTION <b>01</b></span></div>
        <div className="question-stage-content"><div className="kicker"><span /> THE QUESTION</div><h1>{current.question.prompt}</h1>
          {screen.answerRevealed ? <div className="answer-reveal"><span>ANSWER</span><strong>{current.question.answer}</strong></div> : <div className="answer-placeholder"><span className="answer-pulse" /> THE ANSWER IS IN THE HOST’S HANDS</div>}
        </div>
        <div className="question-stage-footer"><span>TAKE A MOMENT. MAKE YOUR CASE.</span><span className="footer-spark">✳</span></div>
      </section> : <>
        <section className="hero">
          <div className="hero-copy"><div className="kicker"><span /> THE VITTA FAMILY GAME SHOW</div><h1>A Vitta bit<br />of <em>fun.</em></h1><p>Pick a topic. Take a chance. See where the coin lands.</p><div className="hero-bottom"><span className="hero-index">01 <i /> 08</span><span className="hero-caption">THE FAMILY EDITION<br /><b>LET’S SEE WHAT YOU KNOW</b></span></div></div>
          <div className="machine" aria-label="Animated vertical coin-drop arcade machine"><div className="machine-topline"><span>THE TIPPING POINT</span><span>GAME NIGHT</span></div><div className="machine-playfield"><div className="cabinet-glass"/><div className="drop-slot">DROP A COIN</div><div className="pin-row pin-row-one"><i/><i/><i/><i/><i/></div><div className="pin-row pin-row-two"><i/><i/><i/><i/><i/><i/></div><div className="pin-row pin-row-three"><i/><i/><i/><i/><i/></div><div className="pin-row pin-row-four"><i/><i/><i/><i/><i/><i/></div><div className="machine-ball"><span>✳</span></div><div className="tipping-shelf"><i/><i/><i/><i/><i/><i/><i/></div><div className="coin-tray"><span>●</span><span>●</span><span>●</span><span>●</span><span>●</span><span>●</span></div><div className="machine-label">THE DROP ZONE</div></div><div className="machine-base"><span>READY</span><span className="machine-dots">● ● ●</span><span>YOUR TURN</span></div></div>
        </section>
        <section className="topics-section"><div className="topics-heading"><div><div className="kicker"><span /> EIGHT WAYS TO PLAY</div><h2>Pick your <em>poison.</em></h2></div><p>Choose your category on the host remote<br />to bring a question to the big screen.</p></div><div className="topic-grid">{topics.map((topic, index) => <article className={`topic-card ${topic.color}`} key={topic.id}><span className="topic-count">0{index + 1}</span><span className="topic-icon">{topic.icon}</span><h3>{topic.name}</h3><span className="topic-card-arrow">↗</span></article>)}</div></section>
      </>}
      <footer className="display-footer"><span>MADE FOR THE PEOPLE AROUND THIS TABLE</span><span>THE VITTA FAMILY GAME <b>✳</b></span></footer>
    </main>
  )
}
