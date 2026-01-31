import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ text = "Loading..." }) => {
    return (
        <div className="flex flex-col items-center justify-center p-8">
            <Loader2 className="animate-spin text-primary h-8 w-8 mb-2" />
            <p className="text-gray-500 text-sm font-medium">{text}</p>
        </div>
    );
};

export default Loader;
