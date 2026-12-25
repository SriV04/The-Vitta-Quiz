import { useState } from 'react'
import { findQuestion, topics } from '../quizData'
import type { ScreenState } from '../screenState'

type Props = { screen: ScreenState; connected: boolean; onNavigate: (path: string) => void; onCommand: (event: string, payload?: string) => void }

export function Controller({ screen, connected, onNavigate, onCommand }: Props) {
  const [topicId, setTopicId] = useState<string>(topics[0].id)
  const topic = topics.find((item) => item.id === topicId) ?? topics[0]
  const current = screen.questionId ? findQuestion(screen.questionId) : null

  return (
    <main className="controller-page">
      <header className="controller-header"><a className="wordmark" href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}><span className="wordmark-mark">V</span><span>VITTA BIT<br />OF FUN</span></a><span className={`connection ${connected ? 'is-connected' : ''}`}><i />{connected ? 'REMOTE CONNECTED' : 'WAITING FOR SERVER'}</span></header>
      <div className="controller-layout"><section className="controller-intro"><div className="kicker"><span /> HOST REMOTE</div><h1>Take the<br /><em>controls.</em></h1><p>Tap any question to send it straight to the big screen.</p><div className="controller-status"><span className="status-light"/><div><small>BIG SCREEN</small><strong>{screen.screen === 'question' && current ? `Showing ${current.topic.name}` : 'Showing topic board'}</strong></div></div></section>
        <section className="controller-panel"><div className="panel-heading"><span>01 / PICK A TOPIC</span><span>{connected ? 'TAP A QUESTION TO SHOW IT' : 'CONNECTING…'}</span></div><div className="controller-topic-tabs" aria-label="Quiz topics">{topics.map((item) => <button className={`controller-topic-tab ${topicId === item.id ? 'selected' : ''}`} key={item.id} onClick={() => setTopicId(item.id)} aria-pressed={topicId === item.id}><span>{item.icon}</span>{item.name}</button>)}</div><div className="controller-question-list"><div className="question-list-title">{topic.icon}　{topic.name.toUpperCase()} <span>CHOOSE A QUESTION</span></div>{topic.questions.map((question, index) => { const isCurrent = screen.screen === 'question' && screen.questionId === question.id; return <button className={`question-command ${isCurrent ? 'is-current' : ''}`} key={question.id} disabled={!connected} onClick={() => onCommand('controller:open-question', question.id)}><span className="command-number">{String(index + 1).padStart(2, '0')}</span><span className="command-prompt">{question.prompt}{isCurrent && <small>ON THE BIG SCREEN</small>}</span><span className="command-arrow">{isCurrent ? '✓' : '↗'}</span></button> })}</div><div className="remote-actions"><button className="remote-button secondary" disabled={!connected || screen.screen !== 'question' || screen.answerRevealed} onClick={() => onCommand('controller:reveal-answer')}><span>Reveal answer</span><b>◉</b></button><button className="remote-button secondary" disabled={!connected || screen.screen !== 'question'} onClick={() => onCommand('controller:show-topics')}><span>Show topics</span><b>⌂</b></button></div><p className="controller-hint">Questions open on the shared screen as soon as you tap them.</p></section></div>
      <footer className="controller-footer"><a href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}>← OPEN THE BIG SCREEN</a><span>A VITTA BIT OF FAMILY FUN</span></footer>
    </main>
  )
}
