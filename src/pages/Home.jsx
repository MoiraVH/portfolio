import Header from '../components/header'
import static_cling from '../assets/images/static_cling.jpg'
import './styles/Home.css'

function Home() {
    return (
        <main>
            <div className='container'>
                
                <section className='dossier'>
                    <div className='dossier-topbar'>
                        <Header />
                        {/* <p>SUBJECT A-34</p>
                        <span className='topbar-chip'>SYS</span> */}
                    </div>

                    <div className='dossier-main'>
                        <div className='panel image-panel'>
                            <img src={static_cling} alt='Portrait panel' />
                        </div>
                        <div className='panel circuit-panel'>
                            <div className='circuit-lines' />
                        </div>
                    </div>

                    <div className='dossier-bottom'>
                        <div className='left-stack'>
                            <div className='panel small-panel fingerprint'>
                                <div className='finger-shape' />
                            </div>
                            <div className='panel small-panel silhouette'>
                                <img src={static_cling} alt='Silhouette panel' />
                            </div>
                        </div>

                        <div className='data-grid'>
                            <div className='data-row'><span>NAME</span><strong>MOIRA V.</strong></div>
                            <div className='data-row'><span>INCEPT DATE</span><strong>03/05/2008</strong></div>
                            <div className='data-row'><span>FUNCTION</span><strong>DESIGNER</strong></div>
                            <div className='data-row'><span>MENTAL STATE</span><strong>UNSTABLE*</strong></div>
                            <div className='data-row'><span>LAST KNOWN LOCATION</span><strong>---</strong></div>
                            <div className='data-row'><span>THREAT ASSESSMENT</span><strong>* * *</strong></div>
                            <div className='data-row'><span>SPECIAL SKILLS</span><strong>UI / BRAND / CODE</strong></div>
                            <div className='wave-panel'>
                                <div className='wave-grid' />
                            </div>
                        </div>
                    </div>
                </section>
            </div>

        </main>
    )
}

export default Home;