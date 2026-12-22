import './src/styles/global.css'

export default function App() {
     return (
            <main className="velore">
                 <nav className="navbar">
                     <h2>VELORÉ</h2>
                     <span>COLLECTIONS</span>
                     <span>ABOUT</span>
                     <span>CART 🛍</span>
                 </nav>
                 <section className="hero">
                     <p className="eyebrow">THE WORLD OF PREMIUM STYLE</p>
                     <h1>
                         BEYOND
                         <br />
                         ORDINARY.
                     </h1>
                     <p className="subtitle">Discover your signature style.</p>
                     <div className="collections">
                         <div>01 — HOODIES</div>
                         <div>02 — CHAINS</div>
                         <div>03 — BRACELETS</div>
                         <div>04 — WATCHES</div>
                     </div>
                     <p className="bottom-text">ELEVATE EVERY DETAIL.</p>
                 </section>
             </main>
      )
}