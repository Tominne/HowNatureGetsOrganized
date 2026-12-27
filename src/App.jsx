import React, { useState } from 'react'

const levels = [
  { icon:'🦋', title:'Organism', summary:'One individual living thing.', detail:'A single butterfly resting on a flower is an organism.' },
  { icon:'🐝', title:'Population', summary:'Members of the same species living in one area.', detail:'All the honeybees of one species living in a meadow form a population.' },
  { icon:'🌼', title:'Community', summary:'Different populations living and interacting in one area.', detail:'Flowers, bees, birds and worms together make up part of a meadow community.' },
  { icon:'🌲', title:'Ecosystem', summary:'Living things interacting with non-living surroundings.', detail:'A forest ecosystem includes trees, animals, soil, sunlight, water and air.' },
  { icon:'🌍', title:'Biosphere', summary:'All the parts of Earth where life exists.', detail:'The biosphere includes life in oceans, on land and in parts of the atmosphere.' }
]

function LevelCard({ level, index }) {
  const [open, setOpen] = useState(false)
  return <article className="card">
    <div className="icon" aria-hidden="true">{level.icon}</div>
    <h3>{index + 1}. {level.title}</h3>
    <p>{level.summary}</p>
    <button type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? 'Show less' : 'Learn more'}</button>
    {open && <p className="detail">{level.detail}</p>}
  </article>
}

function Quiz() {
  const [answer, setAnswer] = useState(null)
  const options = ['Population', 'Ecosystem', 'Organism']
  return <div className="quiz">
    <h2>🧠 Test your knowledge</h2>
    <p>Which level includes both living things and non-living factors such as water and sunlight?</p>
    <div id="answers">{options.map(option => <button key={option} type="button" disabled={answer !== null} onClick={() => setAnswer(option)}>{option}</button>)}</div>
    <p className="feedback" role="status" aria-live="polite">{answer === null ? '' : answer === 'Ecosystem' ? '✅ Correct! An ecosystem includes living and non-living parts.' : 'Not quite. The correct answer is ecosystem.'}</p>
    {answer !== null && <button className="button retry-button" type="button" onClick={() => setAnswer(null)}>Try again</button>}
  </div>
}

export default function App() {
  return <>
    <header><strong>🌱 Nature's Hidden Order</strong><nav aria-label="Main navigation"><a href="#levels">Levels</a><a href="#connections">Connections</a><a href="#quiz">Quiz</a></nav></header>
    <div className="hero"><div className="eyebrow">Explore the living world</div><h1>Nature has a hidden order.</h1><p>From one tiny organism to the whole planet, discover how life fits together in amazing layers.</p><a className="button" href="#levels">Start exploring ↓</a></div>
    <main>
      <section id="levels"><h2>🌎 The five levels of nature</h2><p className="intro">Ecologists study nature at different scales. Explore each level below, starting small and zooming out. Select “Learn more” to reveal an example.</p><div className="grid">{levels.map((level, index) => <LevelCard key={level.title} level={level} index={index} />)}</div></section>
      <section id="connections"><h2>🔗 How it all connects</h2><p>Each level builds on the one before it. A single living thing belongs to a population; populations interact in communities; communities interact with their environment in ecosystems.</p><div className="flow">Organism → Population → Community → Ecosystem → Biosphere</div></section>
      <section id="quiz"><Quiz /></section>
      <section className="sources"><h2>📚 Learn more</h2><p>Explore the science behind ecological organisation:</p><ul><li><a href="https://flexbooks.ck12.org/cbook/ck-12-middle-school-life-science-2.0/section/12.2/primary/lesson/levels-of-ecological-organization-ms-ls/" target="_blank" rel="noopener noreferrer">CK-12: Ecological Organization</a></li><li><a href="https://openstax.org/books/biology-2e/pages/44-1-the-scope-of-ecology" target="_blank" rel="noopener noreferrer">OpenStax: The Scope of Ecology</a></li></ul></section>
    </main>
    <footer>🌿 Nature's Hidden Order · Learn, explore, protect.</footer>
  </>
}
