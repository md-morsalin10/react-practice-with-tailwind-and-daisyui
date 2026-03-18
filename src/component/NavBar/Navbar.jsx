import React, { useState } from 'react';
import Links from './Links';
import { Menu, X } from 'lucide-react';

const navLinks = [
    {
        id: 1,
        title: 'Home',
        path: '/',
    },
    {
        id: 2,
        title: 'About',
        path: '/about',
    },
    {
        id: 3,
        title: 'Services',
        path: '/services',
    },
    {
        id: 4,
        title: 'Portfolio',
        path: '/portfolio',
    },
    {
        id: 5,
        title: 'Blog',
        path: '/blog',
    },
    {
        id: 6,
        title: 'Contact',
        path: '/contact',
    },
];
const Navbar = () => {
   const [open, setOpen] = useState(false)

   const listLinks = navLinks.map(links => <Links key={links.id} links={links}></Links>)

    return (
        <div className='flex justify-between items-center bg-slate-950 p-6 mx-4'>
           <span className='flex'>
               <span className='md:hidden' onClick={()=> setOpen(!open)}> {open ? <X></X>: <Menu></Menu>}</span>
               <h2 className='hidden md:flex'>Demo</h2>
            <ul className={`md:hidden absolute duration-1000 p-3 rounded-md left-4 bg-slate-950 ${open? 'top-23': '-top-50'}`}>{listLinks}</ul>
           </span>
            
            <ul className='hidden md:flex gap-5'>
                {
                    listLinks
                }
            </ul>
            <button className='btn btn-primary btn-outline text-slate-300'>Login</button>
        </div>
    );
};

export default Navbar;