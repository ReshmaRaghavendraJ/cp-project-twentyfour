import Navbarss from "./Navbarss";

export default function About() {
  const galleryImages = [
    "https://4.imimg.com/data4/DW/LU/MY-24805050/firefox-target.jpg",
    "https://5.imimg.com/data5/ML/PB/GLADMIN-40074243/home-furniture.jpg",
    "https://content.jdmagicbox.com/quickquotes/images_main/lg-32-led-tv-3-star-802158729-4kco6ljq.jpg?impolicy=queryparam&im=Resize=(360,360),aspect=fit",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhZmqsUhT63p6Yxc0oqg2CD4W4KV2Fiy1Trw&s",
    "https://content.jdmagicbox.com/comp/khammam/q6/9999p8742.8742.211218185802.j8q6/catalogue/sandeep-refrigerator-works-khammam-washing-machine-repair-and-services-7p3zu2i3jn.jpg",
    "https://images.jdmagicbox.com/quickquotes/images_main/used-i3-hp-second-hand-laptop-15-inch-2226268389-e29y92js.jpg",
  ];

  return (
    <>
      <Navbarss />

      {/* Hero Section */}
      <section className="bg-green-400 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Learn more about our journey, mission, and the people behind our platform.
        </p>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Our Gallery
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl shadow-lg hover:scale-105 transform transition duration-300"
              >
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Your Platform Name. All rights reserved.</p>
      </footer>
    </>
  );
}
