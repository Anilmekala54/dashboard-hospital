import React from 'react';

import { Download } from 'lucide-react';

const LabResults = ({ results }) => {
 
  if (!results ) {
    return (
      <div className="bg-white rounded-lg shadow-md p-5 h-[300px]">
        <h3 className="text-xl font-bold mb-4">Lab Results</h3>
        <p>No lab results available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-5 ">
      
     
      <h3 className="text-[24px] font-extrabold mb-4">Lab Results</h3>
      
    
  
      <ul className="divide-y divide-gray-100">
        
      
        {results.map((result, index) => (
          <li 
            key={index} 
            className="flex justify-between items-center py-3"
          >
           
            <span className="text-sm font-semibold">{result}</span>
            
          
            <Download size={18} className="text-gray-500 cursor-pointer" />
          </li>
        ))}
        
      </ul>
    </div>
  );
};

export default LabResults;