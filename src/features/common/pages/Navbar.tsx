import { Link } from 'react-router'

const Navbar = () => {
    return (
        <nav className=''>
            <ul className='flex flex-row space-x-8 font-semibold'>
                <Link to={'/'}>
                <li>Home</li>
                </Link>
                <li>Post</li>
                <Link to={'/activity'}>
                    <li>Activity</li>
                </Link>
            </ul>
        </nav>
    )
}

export default Navbar