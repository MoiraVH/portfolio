import Header from "../components/header";
import './styles/About.css'
import './styles/Global.css'

function About() {
    return (
        <div>
            <div className="container">
                <section className="dossier">
                    <div className='dossier-topbar'>
                        <Header />
                        {/* <p>SUBJECT A-34</p>
                        <span className='topbar-chip'>SYS</span> */}
                    </div>

                    <h1>About</h1>
                    <p>This is the About page.</p>
                </section>
                
            </div>
        </div>
    )
}

export default About;