// import { format } from 'date-fns';
import { useStoreState } from 'easy-peasy';

const Footer = () => {
    // const year = format(new Date(), 'MMM dd, yyyy');

    const postCount = useStoreState((state) => state.postCount);
  return (
    <footer className='Footer'>
        <p>
            {/* Copyright &copy; {year} */}

            {postCount} Blog Posts
        </p>
    </footer>
  )
}

export default Footer