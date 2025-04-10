import { Outlet } from 'react-router-dom'

const GapComp = () => {
    return (
        <div className='mx-2 md:mx-6 my-6'>
            <Outlet />
        </div>
    )
}

export default GapComp