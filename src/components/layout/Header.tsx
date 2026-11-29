// import { NavLink } from 'react-router-   bdom'
import { KlinqIcon } from '../../assets/icons/klinq'
import Button from '../ui/Button'

export function Header() {
  return (
    <header className="border border-slate-300 bg-white w-[90%] mx-auto rounded-2xl h-[55px]">
        <nav className="flex flex-row items-center justify-between h-full px-10">
            <div className="flex items-center gap-2">
                <KlinqIcon color='blue' />
                <p>Kliniq</p>
            </div>

            <div className='flex flex-row gap-3'>
                <Button> Find a clinic</Button>
                <Button variant='secondary'> Speciality </Button>
                <Button variant='secondary'> How it works</Button>
            </div>

            <div className='flex flex-row gap-3'>
                <Button variant='outline'> Login </Button>
                <Button variant='ghost'> Sign Up</Button>

            </div>
          
        </nav>
    </header>
  )
}
