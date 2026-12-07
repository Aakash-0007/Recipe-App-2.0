import { Sun, Moon } from 'lucide-react'
function HeaderComponent({onToggleDark}) {
return ( 
  <div className='Header'>
   <div className='mt-4 relative flex flex-col items-center sm:justify-end sm:flex-row'>
   
    <h1 className="  sm:inset-x-0 sm:absolute text-center">Recipe App</h1>
   
    <div className='relative sm:mt-2 sm:mr-2'>
        <p>Appearance:</p>
      <button
        onClick={onToggleDark}
        aria-label="Toggle dark mode"
        className="relative mx-auto flex w-40 overflow-hidden rounded-2xl border-2 border-gray-500 bg-foreground text-background cursor-pointer"
      >
        {/* sliding knob: left in light mode, slides right in dark mode */}
        <span className="absolute inset-y-0 left-0 w-1/2 rounded-2xl bg-background transition-transform duration-300 dark:translate-x-full" />

        {/* labels sit on top of the knob/track */}
        <span className="relative justify-center flex z-10 w-1/2 py-1 text-foreground transition-colors duration-300 dark:text-background content-center">
          <Sun className="h-5 w-5 " />
        </span>
        <span className="relative justify-center flex z-10 w-1/2 py-1 text-background transition-colors duration-300 dark:text-foreground">
          <Moon className="h-5 w-5" />
        </span>
     </button></div>
   </div></div>
)        
}
export default function Header({onToggleDark}) {
  return (
    <>
      <HeaderComponent onToggleDark={onToggleDark}/>
    </>
  );
}