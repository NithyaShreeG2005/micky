import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Cake, ChevronDown, Heart, Music2, Pause, Play, Sparkles, X } from 'lucide-react'
import { birthday } from './config.js'

const nav = [['hello','Hello'],['memories','Memories'],['letter','A letter'],['surprise','For you']]

function Confetti({ burst }) {
  return burst ? <div className="confetti" aria-hidden="true">{Array.from({length:48},(_,i)=><i key={i} style={{'--i':i,'--h':`${(i*47)%360}deg`}} />)}</div> : null
}

function App() {
  const [opened, setOpened] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const [lit, setLit] = useState([true,true,true])
  const [giftOpen, setGiftOpen] = useState(false)
  const [hugPressed, setHugPressed] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [musicOn, setMusicOn] = useState(false)
  const [musicMissing, setMusicMissing] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const popConfetti = () => { setCelebrate(true); window.setTimeout(()=>setCelebrate(false),2600) }
  const blowCandle = index => {
    if (!lit[index]) return
    const next = [...lit]
    next[index] = false
    setLit(next)
    if (next.every(x => !x)) popConfetti()
  }
  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (musicOn) { audio.pause(); setMusicOn(false); return }
    try { await audio.play(); setMusicOn(true); setMusicMissing(false) }
    catch { setMusicOn(false); setMusicMissing(true) }
  }
  const candlesOut = !lit.some(Boolean)

  return <>
    <audio ref={audioRef} src={birthday.musicSrc} loop onError={()=>{setMusicMissing(true);setMusicOn(false)}} />
    <div className="krishna-backdrop" style={{backgroundImage:`url("${birthday.krishnaSrc}")`}} aria-hidden="true" />
    <div className="ambient" aria-hidden="true"><span>🪶</span><span>♡</span><span>✧</span><span>✿</span><span>🪈</span><span>♡</span></div>
    <header className="topbar"><a href="#hello" className="brand" aria-label="Back to top">a little <span>♡</span> for you</a><nav>{nav.map(([id,label])=><a href={`#${id}`} key={id}>{label}</a>)}</nav><button className="music-button" onClick={toggleMusic} aria-label={musicOn?'Pause music':'Play music'} title={musicMissing?'Check that the song in src/song is a browser-supported audio file':undefined}>{musicOn?<Pause size={15}/>:<Music2 size={15}/>}<span>{musicOn?'Music on':'A little music'}</span></button></header>
    <main>
      <section className="hero" id="hello">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/>A tiny corner of the internet, just for you<span className="eyebrow-line"/></div>
          <p className="hero-kicker">{birthday.intro}</p><h1>For my favorite<br/><em>{birthday.friendName}</em><span className="hero-heart">♡</span></h1>
          <p className="hero-note">Tap the candles, make a wish, and let Krishna's blessings find you.</p>
          <button className="primary-button" onClick={()=>{setOpened(true);document.getElementById('celebrate').scrollIntoView({behavior:'smooth'})}}>{opened?'Your surprise is open ♡':'Continue the surprise'} <ArrowUpRight size={17}/></button>
          <div className="scroll-cue"><span/>SCROLL A LITTLE <ChevronDown size={13}/></div>
        </div>
        <div className="hero-art" aria-label="Interactive birthday cake. Tap a flame to blow out a candle."><div className="sun-disc"/><span className="art-spark s1">✦</span><span className="art-spark s2">✧</span><span className="art-spark s3">✳</span><div className="flower f1">✿</div><div className="flower f2">❀</div><div className="flower f3">✿</div><div className="cake-wrap"><button type="button" className="candle c1" onClick={()=>blowCandle(0)} aria-label="Blow out candle 1"><i style={{display:lit[0]?'block':'none'}}/></button><button type="button" className="candle c2" onClick={()=>blowCandle(1)} aria-label="Blow out candle 2"><i style={{display:lit[1]?'block':'none'}}/></button><button type="button" className="candle c3" onClick={()=>blowCandle(2)} aria-label="Blow out candle 3"><i style={{display:lit[2]?'block':'none'}}/></button><div className="cake-top"/><div className="cake-layer"><span className="icing">⌁ ⌁ ⌁ ⌁ ⌁</span><span className="cake-heart">♡</span></div><div className="cake-base"/></div><div className="art-caption"><span>{candlesOut?'Wish sent':'tap a flame to make a wish'}</span><Heart size={13} fill="currentColor"/></div></div>
        <div className="hero-bottom"><span>01 / A DAY ALL ABOUT YOU</span><span>MADE WITH LOVE, ALWAYS</span></div>
      </section>

      <section className="celebrate section-pad" id="celebrate"><div className="section-label">THE MAIN EVENT <span>02 — A LITTLE CELEBRATION</span></div><div className="celebrate-grid"><div><p className="script-note">Today is your day, sunshine</p><h2>Happy birthday,<br/><em>my dear Kaushi!</em></h2><p className="body-copy">{birthday.birthdayMessage}</p><a className="text-link" href="#memories">Come take a little trip down memory lane <ArrowDown size={15}/></a></div><div className="celebrate-card"><span className="badge">BIRTHDAY GIRL · 🪶</span><div className="bday-number">ॐ</div><div className="card-phrase">another year<br/>of <em>being you</em></div><div className="card-bottom">KRISHNA’S BLESSINGS, ALWAYS <Heart size={13} fill="currentColor"/></div><span className="card-flower">✿</span></div></div></section>

      <section className="memories section-pad" id="memories"><div className="section-label">LITTLE MOMENTS, BIG LOVE <span>03 — OUR MEMORIES</span></div><div className="section-heading"><div><p className="script-note">Every photo, every little film</p><h2>The memories I keep<br/><em>coming back to.</em></h2></div><p className="section-aside">{birthday.photoCount} photos · {birthday.videoCount} videos<br/>All your beautiful moments are here.<br/><span>Tap a photo or press play on a video ↗</span></p></div><div className="media-grid">{birthday.photos.map((media,i)=>media.kind==='video'?<figure className="video-memory" key={media.src}><div className="video-frame"><video src={media.src} controls preload="metadata" playsInline aria-label={media.caption}/><span className="media-number">V{i+1}</span></div><figcaption>{media.caption}</figcaption></figure>:<button className={`polaroid polaroid-${i+1}`} key={media.src} onClick={()=>setLightbox(media)} style={{'--tilt':media.rotate}} aria-label={`View memory: ${media.caption}`}><div className="photo-frame"><img src={media.src} alt={media.caption} loading="lazy"/><span className="photo-number">{String(i+1).padStart(2,'0')}</span></div><span className="photo-caption">{media.caption}</span><span className="tape"/></button>)}</div></section>

      <section className="letter-section section-pad" id="letter"><div className="section-label">SOMETHING FROM THE HEART <span>04 — A LETTER FOR YOU</span></div><div className="letter-layout"><div className="letter-intro"><p className="script-note">A little prayer for you</p><h2>Just a few words<br/><em>from my heart.</em></h2><p className="body-copy">Some blessings are better written slowly, and kept forever.</p></div><div className={`letter-card ${letterOpen?'is-open':''}`}><div className="envelope"><div className="envelope-back"/><div className="letter-paper"><div className="paper-flower">🪶</div><p className="letter-text">{birthday.letter}</p></div><div className="envelope-front"/><div className="envelope-flap"/><div className="wax-seal">ॐ</div></div><button className="outline-button" onClick={()=>setLetterOpen(!letterOpen)}>{letterOpen?'Fold the letter back':'Open my letter'} <span>♡</span></button></div></div></section>



      <section className="surprise-section section-pad" id="surprise"><div className="section-label">ONE LAST LITTLE THING <span>06 — JUST FOR YOU</span></div><div className="surprise-content"><p className="script-note">I saved the best bit for last</p><h2>A little something,<br/><em>just for you.</em></h2><p className="body-copy">Go on. It’s been waiting for you.</p><button className={'gift '+(giftOpen?'gift-open':'')} onClick={()=>{if(!giftOpen)popConfetti();setGiftOpen(!giftOpen)}} aria-label={giftOpen?'Close the gift':'Open the gift'}><span className="gift-bow">♡</span><span className="gift-lid"/><span className="gift-box"><span/></span><span className="gift-sparkle gs1">✦</span><span className="gift-sparkle gs2">✧</span></button>{giftOpen&&<div className="gift-message"><span className="gift-heart">♡</span><p>{birthday.surprise}</p><strong>You deserve all the happiness in the world! <span>♥</span></strong><span className="from">With all my love, {birthday.yourName}</span></div>}<div className="surprise-extras"><div className="hug-feature"><button className={'hug-button '+(hugPressed?'hug-pressed':'')} onClick={()=>{setHugPressed(true);window.setTimeout(()=>setHugPressed(false),1800)}}><Heart size={19} fill="currentColor"/> Press for a hug</button>{hugPressed&&<><div className="hug-scene" role="img" aria-label="Two people come together and hug"><svg viewBox="0 0 320 170" aria-hidden="true"><g className="hug-person hug-person-left" transform="translate(120 0)"><circle cx="0" cy="37" r="17" fill="#f1c6a5"/><path d="M-17 35Q-19 17 0 17Q19 18 17 35Q9 26 0 28Q-10 28-17 35" fill="#59444a"/><path d="M-17 63Q0 54 17 63L22 111Q0 120-22 111Z" fill="#d88e98"/><path d="M-13 67Q-24 82-10 96M13 67Q30 77 54 76Q48 91 22 94" fill="none" stroke="#f1c6a5" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/><path d="M-12 112L-14 148M12 112L15 148" stroke="#59444a" strokeWidth="9" strokeLinecap="round"/></g><g className="hug-person hug-person-right" transform="translate(200 0)"><circle cx="0" cy="37" r="17" fill="#b9785d"/><path d="M-17 35Q-19 17 0 17Q19 18 17 35Q9 26 0 28Q-10 28-17 35" fill="#49383d"/><path d="M-17 63Q0 54 17 63L22 111Q0 120-22 111Z" fill="#a7a0c6"/><path d="M-13 67Q-30 77-54 76Q-48 91-22 94M13 67Q24 82 10 96" fill="none" stroke="#b9785d" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/><path d="M-12 112L-15 148M12 112L14 148" stroke="#49383d" strokeWidth="9" strokeLinecap="round"/></g><path className="hug-scene-heart" d="M160 55C150 43 133 58 160 79C187 58 170 43 160 55Z" fill="#d48791"/></svg></div><p className="hug-message" role="status">Sending you the biggest, warmest birthday hug! <span>♡</span></p></>}</div></div></div><Confetti burst={celebrate}/></section>
    </main>
    <footer><a href="#hello" className="brand">a little <span>♡</span> for you</a><p>Made with a whole lot of love for {birthday.friendName}.</p><a href="#hello" className="back-top">BACK TO TOP ↑</a></footer>
    {lightbox&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Memory photo" onClick={()=>setLightbox(null)}><button className="lightbox-close" onClick={()=>setLightbox(null)} aria-label="Close photo"><X/></button><img src={lightbox.src} alt={lightbox.caption} onClick={e=>e.stopPropagation()}/><p>{lightbox.caption}</p></div>}
  </>
}

export default App
