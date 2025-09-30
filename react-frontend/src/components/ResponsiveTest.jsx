import React from 'react';

const ResponsiveTest = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50 bg-black/80 text-white p-2 rounded-lg text-xs font-mono">
      <div className="block sm:hidden">XS: &lt;640px</div>
      <div className="hidden sm:block md:hidden">SM: 640px+</div>
      <div className="hidden md:block lg:hidden">MD: 768px+</div>
      <div className="hidden lg:block xl:hidden">LG: 1024px+</div>
      <div className="hidden xl:block 2xl:hidden">XL: 1280px+</div>
      <div className="hidden 2xl:block">2XL: 1536px+</div>
    </div>
  );
};

export default ResponsiveTest;
