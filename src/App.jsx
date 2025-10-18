import { useState } from 'react'
import QRCode from 'qrcode'
import './App.css'

function App() {
  const [url, setUrl] = useState('')
  const [code, setCode] = useState('')

 const generateQR = () => {
  QRCode.toDataURL(url, { width: 400, margin: 2 }, (err, qrUrl) => {
    if (err) return console.error(err)
    setCode(qrUrl)
  })
}


  return (
    <div className='app'>
      <h1>QR CODE GENERATOR</h1>

      <input
        type='text'
        placeholder='Enter a link or text'
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button onClick={generateQR}>Generate</button>

      {code && <img src={code} alt='Generated QR Code' />}
    </div>
  )
}

export default App
