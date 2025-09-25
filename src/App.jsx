import { useEffect, useState, useCallback, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setcharAllowed] = useState(false)
  const [password, setpassword] = useState("")
  const [copied, setCopied] = useState(false);

  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "1234567890"
    if (charAllowed) str += "!@#$%&*_+="

    let pass = ""
    for (let i = 0; i < length; i++) {
      let idx = Math.floor(Math.random() * str.length)
      pass += str.charAt(idx)
    }
    setpassword(pass)
  }, [length, numberAllowed, charAllowed])

  const CopyPasswordToClipboard = useCallback (() => {
    passwordRef.current?.select();
   }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])


  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-black">
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 rounded-2xl bg-white/20 backdrop-blur-md shadow-lg 
                    hover:bg-white/30 transition duration-300">
        <h6 className="text-center text-white font-bold">Password Generator</h6>
        <div className="bg-white items-end gap-4 rounded-md p-2 mt-4">
          <div className="w-full flex gap-2 items-center">
            <input
              type="text"
              value={password}
              className="outline-none w-full py-1 px-3 text-yellow-600"
              placeholder="password"
              readOnly
               ref={passwordRef}
            />
            <button 
            onClick={CopyPasswordToClipboard}
            aria-label = "Copy password"
            className="outline-none bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-1 rounded shadow transition duration-200 focus:ring-2 focus:ring-blue-400">
              copy</button>
            
          </div>
        </div>
        <div className="flex text-sm gap-x-2"></div>
        <br />
        <div className="flex text-sm gap-x-2 text-white">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(Number(e.target.value))}
          />
            <label className='text-yellow'>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={charAllowed}
              id="characterInput"
              onChange={() => setcharAllowed((prev) => !prev)}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
      </div>
    </>
  )
}

export default App