
import React from 'react';
import type { TranslationContent } from '../types';

interface SupplementsTableProps {
  content: TranslationContent['table'];
}

const SupplementsTable: React.FC<SupplementsTableProps> = ({ content }) => {
  const { headers, supplementsData } = content;

  return (
    <div className="border-2 border-amber-400 bg-gray-800/50 shadow-2xl p-4 sm:p-6 md:p-8 rounded-lg">
      <div className="hidden md:grid md:grid-cols-4 gap-px bg-amber-400" dir="ltr">
        {/* Desktop Headers */}
        <div className="bg-gray-800 p-4 text-center font-bold text-amber-400 text-lg flex items-center justify-center">
            {headers.supplements}
        </div>
        {supplementsData.map((sup, index) => (
          <div key={index} className="bg-gray-800 p-4 text-center font-bold text-lg flex flex-col items-center justify-center">
            <span className="text-white">{sup.name}</span>
            {sup.subName && <span className="text-gray-400 text-sm">{sup.subName}</span>}
          </div>
        )).reverse()}

        {/* Desktop Rows */}
        <div className="bg-gray-800 p-4 text-center font-bold text-amber-400 text-lg flex items-center justify-center">
          {headers.quantity}
        </div>
        {supplementsData.map((sup, index) => (
          <div key={index} className="bg-gray-700 p-4 text-center text-gray-200 flex items-center justify-center">
            {sup.quantity}
          </div>
        )).reverse()}
        
        <div className="bg-gray-800 p-4 text-center font-bold text-amber-400 text-lg flex items-center justify-center">
          {headers.timing}
        </div>
        {supplementsData.map((sup, index) => (
          <div key={index} className="bg-gray-700 p-4 text-center text-gray-200 flex items-center justify-center">
            {sup.timing}
          </div>
        )).reverse()}
      </div>

      {/* Mobile View */}
      <div className="md:hidden space-y-6">
        {supplementsData.map((sup, index) => (
          <div key={index} className="bg-gray-800 border border-amber-400 rounded-lg p-4">
            <div className="text-center mb-4 pb-2 border-b border-amber-400">
              <h3 className="text-xl font-bold text-white">{sup.name}</h3>
              {sup.subName && <p className="text-gray-400">{sup.subName}</p>}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <strong className="text-amber-400">{headers.quantity}:</strong>
                <span className="text-gray-200 text-right">{sup.quantity}</span>
              </div>
              <div className="flex justify-between items-center">
                <strong className="text-amber-400">{headers.timing}:</strong>
                <span className="text-gray-200 text-right">{sup.timing}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SupplementsTable;
