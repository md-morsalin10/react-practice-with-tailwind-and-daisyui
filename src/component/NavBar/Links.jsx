import React from 'react';

const Links = ({links}) => {
    return (
        <div className='hover:text-blue-400 text-slate-300'>
            <li><a href={links.path}>{links.title}</a></li>
        </div>
    );
};

export default Links;