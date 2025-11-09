import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { assets } from "../assets/assets/assets.js";

const certificates = [
  {
    id: 1,
    title: "React JS Certified Developer",
    institution: "European IT Solutions Institute",
    date: "November 2025",
    description:
      "This certification validates foundational cloud and cloud concepts, Industrial Attachment Web Development and support.",


    image:assets.certificate1,
  },
  {
    id: 2,
    title: "Professional Junior Frontend Developer",
    institution: "Hablu Programmer",
    date: "January 2024",
    description:
      "This certification demonstrates I specialize in building fast, modern web apps using React.js",
    image:assets.certificate2,
  },
  {
    id: 3,
    title: "Web Design & Development Level-3",
    institution: "National Skills Development Authority{NSDA}",
    date: "November 2025",
    description:
      "I create responsive, scalable frontend solutions tailored to real-world use cases.The permission by NSDA GOVT",
    image:assets.certificate3,
  },
];

export default function Certificate() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="py-20 bg-dark-200">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-">
            Training & <span className='text-purple'>Certifications</span>
          </h2>
          <p className="text-gray-500 mt-2">
            List of professional training and certifications achieved.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.7 }}
              className="bg-white shadow-md rounded-xl overflow-hidden text-center hover:shadow-xl hover:-translate-y-2 transition-transform duration-300"
            >
              <motion.img
                src={cert.image}
                alt={cert.title}
                className="w-full h-56 object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              <div className="p-5">
                <h3 className="font-semibold text-lg text-gray-800">
                  {cert.title}
                </h3>
                <p className="text-gray-500 text-sm mt-1 mb-3">
                  {cert.institution}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCert(cert)}
                  className="bg-purple text-white px-4 py-2 rounded-md hover:bg-purple-900 transition-all"
                >
                  View Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal with AnimatePresence */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-lg shadow-lg max-w-2xl w-full mx-4 relative"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-purple-700 text-white px-6 py-3 rounded-t-lg flex justify-between items-center">
                  <h3 className="font-semibold">{selectedCert.title}</h3>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="text-white hover:text-gray-200 text-2xl leading-none"
                  >
                    &times;
                  </button>
                </div>

                <div className="p-6 space-y-3 text-gray-800">
                  <p>
                    <strong>Institution:</strong> {selectedCert.institution}
                  </p>
                  <p>
                    <strong>Date Earned:</strong> {selectedCert.date}
                  </p>
                  <p>
                    <strong>Description:</strong> {selectedCert.description}
                  </p>
                  <motion.img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="rounded-lg mt-4 w-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  />
                </div>

                <div className="px-6 py-4 border-t text-right">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCert(null)}
                    className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
                  >
                    Close
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
