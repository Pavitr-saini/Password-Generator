import { useState, useCallback, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [length, setLength] = useState(12);
  const [numberAllow, setNumberAllow] = useState(true);
  const [charAllow, setCharAllow] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberAllow) str += "0123456789";
    if (charAllow) str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllow, charAllow, setPassword]);

  useEffect(() => { passwordGenerator() }, [length, numberAllow, charAllow, passwordGenerator]);
  
  const passwordRef = useRef(null);
  
  const passwordCopy = useCallback(() => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [password]);

  return (
    <div className='min-h-screen w-full flex items-center justify-center p-4 relative overflow-x-hidden'>
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="bg-grid"></div>
        <div className="glow-blob-1"></div>
        <div className="glow-blob-2"></div>
      </div>

      <div className='w-full max-w-xl premium-card rounded-3xl p-5 sm:p-8 md:p-12 relative z-10 mx-auto transition-all duration-500 my-8'>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 text-center">
          <svg className="w-10 h-10 sm:w-12 sm:h-12 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white'>
            Password<br className="sm:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 block sm:inline mt-1 sm:mt-0">Generator</span>
          </h1>
        </div>
        
        <div className='relative mb-10 group'>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
          <div className='relative flex items-center bg-[#09090b] rounded-2xl p-2 border border-white/10 shadow-inner'>
            <input 
              type="text" 
              value={password} 
              placeholder="Generating..." 
              readOnly 
              className='w-full py-3 sm:py-4 px-3 sm:px-4 bg-transparent text-lg sm:text-xl md:text-2xl outline-none text-cyan-300 placeholder-white/20 font-mono-variant tracking-wider' 
              ref={passwordRef} 
            />
            <button 
              onClick={passwordCopy} 
              className='relative overflow-hidden bg-white/5 hover:bg-white/10 transition-all duration-300 p-3 sm:p-4 sm:px-6 rounded-xl font-semibold text-white/90 cursor-pointer flex-shrink-0 flex items-center gap-2 group/btn border border-white/5 hover:border-white/20'
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-cyan-600/20 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
              {copied ? (
                <>
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  <span className="text-green-400">Copied</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  <span className="hidden sm:block">Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className='space-y-6 sm:space-y-8'>
          <div className='flex flex-col gap-3 sm:gap-4'>
            <div className='flex justify-between items-center'>
              <label className='text-xs sm:text-sm md:text-base font-medium text-gray-300 uppercase tracking-wider'>Password Length</label>
              <span className='bg-violet-500/20 border border-violet-500/30 text-violet-300 py-1 px-3 sm:px-4 rounded-lg font-mono-variant font-bold text-base sm:text-lg block text-center min-w-[3rem] sm:min-w-[4rem]'>{length}</span>
            </div>
            <input 
              type="range" 
              min={6} 
              max={40} 
              value={length} 
              onChange={(e)=>{setLength(Number(e.target.value))}} 
              className='w-full' 
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 pt-6 border-t border-white/10">
            <label className='flex-1 flex items-center gap-3 sm:gap-4 cursor-pointer p-3 sm:p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 hover:border-white/20 transition-all'>
              <input 
                type="checkbox" 
                checked={numberAllow} 
                onChange={()=>{ setNumberAllow((prev)=>!prev)}}
                className='custom-checkbox shrink-0'
              /> 
              <span className='font-medium text-gray-300 text-sm sm:text-base select-none'>Numbers (0-9)</span>
            </label>
            
            <label className='flex-1 flex items-center gap-3 sm:gap-4 cursor-pointer p-3 sm:p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 hover:border-white/20 transition-all'>
              <input 
                type="checkbox" 
                checked={charAllow} 
                onChange={()=>{ setCharAllow((prev)=>!prev)}}
                className='custom-checkbox shrink-0'
              />
              <span className='font-medium text-gray-300 text-sm sm:text-base select-none'>Symbols (!@#)</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
 