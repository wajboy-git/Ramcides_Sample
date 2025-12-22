import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Instagram, Facebook, X as XIcon, Youtube } from "lucide-react";
import { useState } from "react";

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    {
      id: "phone",
      icon: <Phone size={24} />,
      color: "bg-green-500 hover:bg-green-600",
      label: "Call",
      action: () => window.open("tel:+914412345678")
    },
    {
      id: "whatsapp",
      icon: <MessageCircle size={24} />,
      color: "bg-green-400 hover:bg-green-500",
      label: "WhatsApp",
      action: () => window.open("https://wa.me/914412345678")
    },
    {
      id: "instagram",
      icon: <Instagram size={24} />,
      color: "bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600",
      label: "Instagram",
      action: () => window.open("https://instagram.com/ramcides")
    },
    {
      id: "facebook",
      icon: <Facebook size={24} />,
      color: "bg-blue-600 hover:bg-blue-700",
      label: "Facebook",
      action: () => window.open("https://facebook.com/ramcides")
    },
    {
      id: "x",
      icon: <XIcon size={24} />,
      color: "bg-black hover:bg-gray-900",
      label: "X",
      action: () => window.open("https://x.com/ramcides")
    },
    {
      id: "youtube",
      icon: <Youtube size={24} />,
      color: "bg-red-600 hover:bg-red-700",
      label: "YouTube",
      action: () => window.open("https://youtube.com/@ramcides")
    }
  ];

  return (
    <AnimatePresence>
      <div className="fixed right-6 bottom-6 z-30 flex flex-col items-center gap-2">
        {/* Contact Options */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-3 mb-2"
          >
            {contactOptions.map((option, idx) => (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, scale: 0.5, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={option.action}
                className={`w-14 h-14 rounded-full ${option.color} text-white shadow-lg flex items-center justify-center transition-all duration-200 group relative`}
                title={option.label}
              >
                {option.icon}
                <span className="absolute right-16 bg-gray-800 text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {option.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* Main Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 text-white ${
            isOpen ? "bg-red-500 hover:bg-red-600" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isOpen ? <XIcon size={24} /> : <Phone size={24} />}
        </motion.button>
      </div>
    </AnimatePresence>
  );
}
