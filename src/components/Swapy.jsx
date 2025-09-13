import { createSwapy } from 'swapy';
import { useEffect, useRef } from 'react';

function Swapy() {
  const swapy = useRef(null);
  const container = useRef(null);

  useEffect(() => {
    if (container.current) {
      swapy.current = createSwapy(container.current,{
        animation:"dynamic"
      });
      swapy.current.onSwap((event) => {
        console.log('Swap event:', event);
      });
    }

    return () => {
      swapy.current?.destroy();
    };
  }, []);

  return (
    <div ref={container} className="flex flex-col items-center justify-center bg-primary mt-10">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">PayZoll Swap Interface</h1>
      <p className="text-gray-700 text-center mb-6 max-w-lg">
        Easily swap assets in a decentralized manner with blockchain-powered security and efficiency.
      </p>
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
        <div className="grid grid-cols-3 gap-4">
          <div data-swapy-slot="a" className="border p-4 rounded-lg text-center bg-blue-50">
            <div data-swapy-item="a" className="cursor-pointer">Asset A</div>
          </div>
          <div data-swapy-slot="b" className="border p-4 rounded-lg text-center bg-green-50">
            <div data-swapy-item="b" className="cursor-pointer">Asset B</div>
          </div>
          <div data-swapy-slot="c" className="border p-4 rounded-lg text-center bg-yellow-50">
            <div data-swapy-item="c" className="cursor-pointer">Asset C</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Swapy;