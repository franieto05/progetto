import Surveillance from "./Surveillance";
import { useState, useEffect } from 'react'
import './App.css'

function SchermataLeggenda({
  titolo,
  tornaIndietro
}: {
  titolo: string
  tornaIndietro: () => void
}) {
  const [sezioneAttiva, setSezioneAttiva] = useState('')
  const sezioni = [
    'STORIA',
    'CURIOSITÀ',
    'AVVISTAMENTI',
    'APPROFONDIMENTI'
  ]

  return (
    <div className="schermata-leggenda">

      <div className="finestra-archivio">

        <div className="barra-titolo-archivio">
          <span>▣ ARCHIVIO LEGGENDE - VISUALIZZATORE</span>
          <button onClick={tornaIndietro}>X</button>
        </div>

        <div className="menu-superiore">
          <button onClick={tornaIndietro}>File</button>
          <span>Visualizza</span>
          <span>?</span>
        </div>

        <div className="percorso-archivio">
          C:\DOCUMENTI\{titolo}
        </div>

        <div className="corpo-archivio">

          <div className="elenco-sezioni">
            {sezioni.map((sezione) => (
              <button
                key={sezione}
                className={
                  sezioneAttiva === sezione ? 'sezione-attiva' : ''
                }
                onClick={() => setSezioneAttiva(sezione)}
              >
                <span>📁</span>
                {sezione}
              </button>
            ))}
          </div>

          <div className="contenuto-archivio">
            {sezioneAttiva === '' ? (
              <p>Seleziona una cartella per visualizzarne il contenuto.</p>
            ) : (
              <>
                <h2>📄 {sezioneAttiva}</h2>
                <div className="testo-archivio">
                  <p>Contenuto: {sezioneAttiva}</p>
                </div>
              </>
            )}
          </div>

        </div>

        <div className="barra-stato-archivio">
          <span>4 elementi</span>
          <span>
            {sezioneAttiva || 'Nessun elemento selezionato'}
          </span>
        </div>

      </div>
    </div>
  )
}

function App() {

  // Memorizza quale schermata deve essere visualizzata
  const [schermata, setSchermata] = useState('inizio')
  useEffect(() => {
  if (schermata === 'interferenze') {
    const timer = setTimeout(() => {
      setSchermata('computer')
    }, 5000)

    return () => clearTimeout(timer)
  }
}, [schermata])
  return (
    <div className="contenitore">

      {schermata === 'inizio' && (
        <div className="schermata-iniziale">
          <button
            className="pulsante-enter"
            onClick={() => setSchermata('email')}
          >
            ENTER
          </button>
        </div>
      )}

      {schermata === 'email' && (
        <div className="schermata-email">

          <div className="finestra-email">

            <div className="barra-titolo">
              <span>✉ SYSTEM MAIL - Messaggio ricevuto</span>
              <span className="chiudi">_ □ X</span>
            </div>

            <div className="menu-email">
              File&nbsp;&nbsp; Modifica&nbsp;&nbsp; Visualizza&nbsp;&nbsp;
              Strumenti&nbsp;&nbsp; ?
            </div>

            <div className="dati-email">
              <p>FROM: UNKNOWN_SOURCE</p>
              <p>SUBJECT: YOU HAVE BEEN SELECTED</p>
              <p>ENCRYPTION: ENABLED</p>
            </div>

            <div className="testo-email">

              <h2>Ti stavamo aspettando.</h2>

              <p>Non sappiamo come tu abbia trovato questo indirizzo.</p>

              <p>Ma ormai non ha più importanza.</p>

              <p>
                Ci sono cose che non dovrebbero essere cercate.
                E altre che non dovrebbero essere trovate.
              </p>

              <p>L'archivio è stato riaperto.</p>

              <p>
                Da questo momento, ogni accesso verrà registrato.
              </p>

              <div className="richiesta-accesso">
                <p>DO YOU WISH TO CONTINUE?</p>
                <div className="pulsanti-accetta">
  <button onClick={() => setSchermata('interferenze')}>
    ACCETTA
  </button>

  <button onClick={() => setSchermata('interferenze')}>
    ACCETTA
  </button>
</div> 
              </div>
            </div>
            <div className="barra-stato">
              CONNECTION ESTABLISHED // USER IDENTIFIED
            </div>
          </div>
        </div>
      )}
    {schermata === 'interferenze' && (
  <div className="schermata-interferenze">
    <p>CONNECTION LOST...</p>
    <p>RECONNECTING TO SERVER...</p>
    <p>PLEASE WAIT</p>
  </div>
)}
{schermata === 'computer' && (
  <div className="schermata-computer">
    <div className="desktop">
      <div className="presenza-vecchio"></div>
      <div className="icona-documenti"
      onClick={() => setSchermata('avviso')} >
      <div className="icona-cartella">📁</div>
      <span>Documenti</span>
</div>
      <div className="barra-inferiore">
        <button>Start</button>
        <span>23:47</span>
      </div>

    </div>
  </div>
)}
{schermata === 'avviso' && (
  <div className="avviso-sorveglianza">
    <h1>TI VEDO</h1>
    <p>IL SISTEMA HA RILEVATO UN NUOVO UTENTE.</p>
    <p>ATTIVARE LA VIDEOCAMERA PER CONTINUARE?</p>
    <button onClick={() => setSchermata('sorveglianza')}>
      ATTIVA
    </button>
  </div>
)}
{schermata === 'avviso' && (
  <div className="avviso-sorveglianza">
    <h1>TI VEDO</h1>
    <p>NUOVO UTENTE RILEVATO.</p>
    <p>IDENTIFICAZIONE NECESSARIA.</p>
    <p>ATTIVARE VIDEOCAMERA?</p>
    <button onClick={() => setSchermata('sorveglianza')}>
      ATTIVA
    </button>
  </div>
)}
{schermata === 'sorveglianza' && (
  <Surveillance onDetected={() => setSchermata('documenti')} />
)}
{schermata === 'documenti' && (
  <div className="schermata-computer">
    <div className="desktop">
      <div className="finestra-documenti">
       <div className="titolo-documenti">
  <span>📁 Documenti</span>
  <div className="pulsanti-finestra">
    <button>_</button>
    <button>□</button>
    <button>X</button>
  </div>
</div>
<div className="barra-indirizzo">
  Indirizzo: C:\Documenti
</div>
<div className="contenuto-documenti">
  <p>Questa cartella contiene i seguenti elementi:</p>
<div className="elenco-leggende">
  <div
  className="icona-leggenda"
  onClick={() => setSchermata('olandese')}>
  <span>📁</span>
  <p>OLANDESE.exe</p>
</div>
  <div
  className="icona-leggenda"
  onClick={() => setSchermata('maciara')}
>
  <span>📁</span>
  <p>MACIARA.dat</p>
</div>
<div
  className="icona-leggenda"
  onClick={() => setSchermata('kandisha')}>
  <span>📁</span>
  <p>KANDISHA.sys</p>
</div>
<div
  className="icona-leggenda"
  onClick={() => setSchermata('kitsune')}>
  <span>📁</span>
  <p>KITSUNE.bin</p>
</div>
  </div>
</div>
      </div>
      <div className="barra-inferiore">
        <button>Start</button>
        <span>23:47</span>
      </div>

    </div>

  </div>
)}
{schermata === 'olandese' && (
  <SchermataLeggenda titolo="OLANDESE VOLANTE" 
  tornaIndietro={() => setSchermata('documenti')}/>
)}

{schermata === 'maciara' && (
  <SchermataLeggenda titolo="MACIARA"
  tornaIndietro={() => setSchermata('documenti')} />
)}

{schermata === 'kandisha' && (
  <SchermataLeggenda titolo="AISHA KANDISHA"
  tornaIndietro={() => setSchermata('documenti')} />
)}

{schermata === 'kitsune' && (
  <SchermataLeggenda titolo="KITSUNE"
  tornaIndietro={() => setSchermata('documenti')} />
)}
    </div>
  )
}

export default App


