// import React from 'react'

// const Header = () => {
//   return (
//     <section
//       className="bg-white  text-black font-semibold 
//         flex justify-center gap-10 py-2 text-sm shadow-md shadow-amber-400 shadow-b-lg relative z-10"
//     >
//       <a href="#">Books & More</a>
//       <a href="#">Mobiles & Tablets</a>
//       <a href="#">TVs & Electronics</a>
//       <a href="#">Laptop & Accessories</a>
//       <a href="#">Computer & Peripherals</a>
//       <a href="#">Smart Technology</a>
//       <a href="#">Mobile Accessories</a>
//     </section>
//   );
// }

// export default Header



import React, { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* TOP NAV */}
      <section
        className="bg-white text-black font-semibold 
        flex justify-center gap-10 py-3 text-sm shadow-md relative z-20"
      >
        <button
          onClick={() => setOpen(!open)}
          className="hover:text-orange-600"
        >
          Books & More
        </button>

        <button
          onClick={() => setOpen(!open)}
          className="hover:text-orange-600"
        >
          Mobiles & Tablets
        </button>

        <a href="#" className="hover:text-orange-600">
          Mobiles & Tablets
        </a>
        <a href="#" className="hover:text-orange-600">
          TVs & Electronics
        </a>
        <a href="#" className="hover:text-orange-600">
          Laptop & Accessories
        </a>
        <a href="#" className="hover:text-orange-600">
          Computer & Peripherals
        </a>
        <a href="#" className="hover:text-orange-600">
          Smart Technology
        </a>
        <a href="#" className="hover:text-orange-600">
          Mobile Accessories
        </a>
      </section>

      {/* MEGA MENU */}
      {open && (
        <div
          className="fixed top-[70px] inset-x-16     /* LEFT + RIGHT SPACE */
          h-[calc(100vh-80px)] bg-white z-10 
          px-10 py-8 overflow-auto rounded-lg shadow-lg"
        >
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-8 text-2xl font-bold"
          >
            ✕
          </button>

          {/* Mega Menu Container */}
          <div className="grid grid-cols-6 gap-6">
            {/* COL 1 */}
            <div className="bg-gray-100 p-4 rounded">
              <h3 className="font-bold text-orange-600 mb-2">Mobiles</h3>
              <p>Galaxy AI Phones</p>
              <p>IPhones</p>
              <p>Smart Phones</p>
              <p>Basic Phones</p>

              <h3 className="font-bold text-orange-600 mt-4 mb-2">
                Mobile Brands
              </h3>
              <p>Apple</p>
              <p>Samsung</p>
              <p>OnePlus</p>
              <p>Google</p>
              <p>Nokia</p>
              <p>Nothing</p>
              <p>Vivo</p>
              <p>Oppo</p>
              <p>Redmi</p>
              <p>Xiaomi</p>
              <p>Realme</p>
            </div>

            {/* COL 2 */}
            <div className="bg-white p-4 rounded">
              <h3 className="font-bold text-orange-600 mb-2">Carvaan</h3>
              <p>Carvaan</p>
              <p>Itel</p>
              <p>Tecno</p>
              <p>HMD</p>
              <p>POCO</p>

              <h3 className="font-bold text-orange-600 mt-4 mb-2">
                Mobile Accessories
              </h3>
              <p>Chargers</p>
              <p>Adapters</p>
              <p>Car Chargers</p>
              <p>Wall Chargers</p>
              <p>Wireless Chargers</p>
              <p>Cables & Connectors</p>
              <p>Headphones & Headsets</p>
              <p>Wired</p>
              <p>Wireless</p>
              <p>True Wireless</p>
              <p>Bluetooth Speakers</p>
            </div>

            {/* COL 3 */}
            <div className="bg-gray-100 p-4 rounded">
              <h3 className="font-bold text-orange-600 mb-2">Cases & Covers</h3>
              <p>Powerbanks</p>
              <p>Memory Cards</p>
              <p>Mobile Holders</p>
              <p>Pendrives</p>
              <p>Screen Protectors</p>

              <h3 className="font-bold text-orange-600 mt-4 mb-2">
                Accessories Brands
              </h3>
              <p>Apple</p>
              <p>Samsung</p>
              <p>Boat</p>
              <p>Bose</p>
              <p>Marshall</p>
              <p>Sony</p>
              <p>Realme</p>
              <p>Noise</p>
              <p>Anker Soundcore</p>
              <p>Conekt</p>
            </div>

            {/* COL 4 */}
            <div className="bg-white p-4 rounded">
              <p>Fingers</p>
              <p>Gripp</p>
              <p>Inbase</p>
              <p>SanDisk</p>
              <p>Heiger</p>
              <p>Space</p>
              <p>Ambrane</p>
              <p>HapiPola</p>
              <p>Cool Touch</p>
              <p>Flifit</p>
              <p>New Case</p>
              <p>Smart Touch</p>
              <p>Pc</p>
              <p>JBL</p>
              <p>Lapcare</p>
              <p>Swiss Military</p>
              <p>Arrow</p>
            </div>

            {/* COL 5 */}
            <div className="bg-gray-100 p-4 rounded">
              <p>RIBET</p>
              <p>Redmi</p>
              <p>Zebronics</p>
              <p>LG</p>
              <p>PowerUp</p>
              <p>Tecno</p>
              <p>Yarr</p>
              <p>Nothing</p>
              <p>Skullcandy</p>
              <p>OnePlus</p>
            </div>

            {/* COL 6 - IMAGE */}
            <div className="bg-gray-100 p-4 rounded flex items-center justify-center">
              <img
                src="https://img-prd-pim.poorvika.com/navigation/Google-Pixel-10-Pro-5G.webp"
                className="rounded-lg"
                alt="Google Pixel"
              />
            </div>
          </div>
        </div>
      )}

      {/* MEGA MENU for Mobiles & Tablets */}
      {open && (
        <div
          className="fixed top-[70px] inset-x-16     /* LEFT + RIGHT SPACE */
          h-[calc(100vh-80px)] bg-white z-10 
          px-10 py-8 overflow-auto rounded-lg shadow-lg"
        >
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-8 text-2xl font-bold"
          >
            ✕
          </button>

          {/* Mega Menu Container */}
          <div className="grid grid-cols-6 gap-6">
            {/* COL 1 */}
            <div className="bg-gray-100 p-6 rounded space-y-2  text-sm text-gray-600">
              <h3 className="font-bold text-orange-600 mb-2">Laptops</h3>
              <p >MacBooks</p>
              <p>MacBooks Air</p>
              <p>MacBooks Pro</p>
              <p>2 In 1 Laptops</p>
              <p>Gaming Laptops</p>
              <p>Windows Laptops</p>
              {/* <p>Laptop Brands</p> */}
              <h3 className="font-bold text-orange-600 mb-2">Laptop Brands</h3>

              <p>Apple</p>
              <p>Asus</p>
              <p>Dell</p>
              <p>HP</p>
              <p>Lenovo</p>
              <p>Acer</p>
              <p>Samsung</p>
              {/* <p>Desktop PCs</p> */}
              <h3 className="font-bold text-orange-600 mb-2">Desktop PCs</h3>

              <p>All In One PCs</p>
            </div>

            {/* COL 2 */}
            <div className="bg-white p-4 rounded text-sm">
              <p>IMac</p>
              <p>Tower PCs</p>
              <p>Mini PCs</p>
              <h3 className="font-bold text-orange-600 flex  mb-2">
                Refurbished Laptops
              </h3>
              <h3 className="font-bold text-orange-600 flex mb-2">
                Computer & Laptop Accessories
              </h3>
              <p>Chargers</p>
              <p>Adapters</p>
              <p>Printers</p>
              <p>Cables</p>
              <p>Connectors</p>
              <p>External Data Storage</p>
              <p>External Hard Disks</p>
              <p>External Solid State Drives</p>
              <p>Keyboards</p>
              <p>Laptop Stands</p>
              <p>Laptop Cooling Pads</p>
              <p>Laptop Bags</p>
            </div>

            {/* COL 3 */}
            <div className="bg-gray-100 p-4 rounded">
              <p>Mouse</p>
              <p>Pendrives</p>
              <p>Stylus Pens</p>
              <p>Screen Protectors</p>
              <p>Webcams</p>
              <p>Mouse Pad</p>
              <h3 className="font-bold text-orange-600 mb-2">Networking</h3>
              <p>Data Card & Dongles</p>
              <h3 className="font-bold text-orange-600 mb-2">Tabs & IPad</h3>

              <p>IPad</p>
              <p>Tabs</p>
              {/* <p>Brands</p> */}
              <h3 className="font-bold text-orange-600 mb-2">Brands</h3>

              <p>Apple</p>
              <p>Lenovo</p>
              <p>Samsung</p>
              <h3 className="font-bold text-orange-600 mb-2">
                Tabs & IPad Accessories
              </h3>

              <p>Chargers</p>
            </div>

            {/* COL 4 */}
            <div className="bg-white p-4 rounded">
              <p>Adapters</p>
              <p>Cases & Covers</p>
              <p>Screen Protectors</p>
              <p>Pencil</p>
              <p>Cables</p>
              <p>Tab Keyboards</p>
              <h3 className="font-bold text-orange-600 mb-2">
                Computer Peripherals
              </h3>
              <p>Monitors</p>
              <p>Power Supplies</p>
              <p>Cabinets</p>
              <p>Coolers</p>
              <p>Motherboards</p>
              <p>Internal Storage Devices</p>
              <p>Headphone Stands</p>
              <p>Graphics Cards</p>
              <p>Headphones</p>
              <p>Memory</p>
            </div>

            {/* COL 5 */}
            <div className="bg-gray-100 p-4 rounded">
              <p>Desktop Ram</p>
              <p>Laptop Ram</p>
              <p>Processors</p>
              <p>UPS</p>
              <p>Software</p>
              <p>Office Tools</p>
              <p>Operating Software</p>
            </div>

            {/* COL 6 - IMAGE */}
            <div className="bg-gray-100 p-4 rounded flex items-center justify-center">
              <img
                src="https://img-prd-pim.poorvika.com/navigation/Lenovo-LOQ-gaming-laptop-W.webp"
                className="rounded-lg"
                alt="Google Pixel"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
