"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Sparkles, ArrowUpRight } from "lucide-react";

const WHATSAPP_NUMBER = "919816012171";

const QUICK_TOPICS = [
  {
    id: "rooms",
    label: "Room Rates & Availability",
    userText: "Hi OREN Kasauli, I would like to know room rates and availability.",
    botReply:
      "We offer 40 valley-facing rooms & suites including Attic Rooms, Plunge Pool & Jacuzzi Suites. You can check live rates or continue directly with our reservations team on WhatsApp!",
  },
  {
    id: "location",
    label: "Location & Directions",
    userText: "Hi OREN Kasauli, please share your exact location and Google Map link.",
    botReply:
      "OREN Kasauli is located on Dharampur–Kasauli Road, V.P.O. Sanawar, Solan (10 km from Dharampur, 65 km from Chandigarh Airport). Google Map: https://maps.google.com/?q=OREN+KASAULI",
  },
  {
    id: "events",
    label: "Events & Group Bookings",
    userText: "Hi OREN Kasauli, I want to inquire about an event or group stay.",
    botReply:
      "We host intimate mountain celebrations, corporate retreats, and starlit bonfire evenings. Tap below to share your dates with our event team on WhatsApp!",
  },
  {
    id: "dining",
    label: "Dining & Amenities",
    userText: "Hi OREN Kasauli, tell me about your dining and amenities.",
    botReply:
      "Enjoy our Open-to-Sky Pure Vegetarian restaurant, private nature trails, on-site parking, and scenic Himalayan viewpoints.",
  },
];

export default function WhatsAppBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Namaste! Welcome to OREN Kasauli. Ask me anything or choose a quick topic below to connect on WhatsApp.",
      whatsappQuery: "Hi OREN Kasauli, I would like assistance with my stay.",
    },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const openWhatsApp = (text) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleTopicClick = (topic) => {
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: topic.label },
      { sender: "bot", text: topic.botReply, whatsappQuery: topic.userText },
    ]);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: trimmed },
      {
        sender: "bot",
        text: "Thank you! Tap below to send this directly to our OREN Kasauli concierge on WhatsApp for an immediate reply.",
        whatsappQuery: trimmed,
      },
    ]);
    setInputValue("");
    openWhatsApp(trimmed);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent="true"
            className="mb-3 w-[calc(100vw-2rem)] max-w-[350px] sm:max-w-[370px] rounded-2xl sm:rounded-3xl bg-[#cd9932] border border-[#ffffff]/20 shadow-[0_20px_50px_rgba(255,255,255,0.28)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#cd9932] text-[#ffffff] border-b border-[#ffffff]/25 px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#ffffff]/15 flex items-center justify-center relative">
                  <Sparkles className="w-4 h-4 text-[#ffffff]" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#ffffff]" />
                </div>
                <div>
                  <h4
                    className="text-sm font-semibold tracking-wide leading-tight text-[#ffffff]"
                    style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                  >
                    OREN AI Concierge
                  </h4>
                  <span className="text-[10px] text-[#ffffff]/80 block">
                    Instant WhatsApp Support
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-[#ffffff]/15 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close WhatsApp AI chat"
              >
                <X className="w-4 h-4 text-[#ffffff]" />
              </button>
            </div>

            {/* Chat Messages */}
            <div
              ref={scrollRef}
              data-lenis-prevent="true"
              className="p-3.5 sm:p-4 space-y-3 max-h-[260px] overflow-y-auto overscroll-contain bg-[#cd9932]"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "bg-[#ffffff] text-[#b88524] font-medium rounded-br-sm"
                        : "bg-[#b88524] text-[#ffffff] border border-[#ffffff]/25 rounded-bl-sm"
                    }`}
                    style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                  >
                    <p>{msg.text}</p>
                    {msg.whatsappQuery && (
                      <button
                        type="button"
                        onClick={() => openWhatsApp(msg.whatsappQuery)}
                        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-[11px] font-semibold transition-colors cursor-pointer shadow-sm"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Chat on WhatsApp</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick Topic Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleTopicClick(topic)}
                    className="px-2.5 py-1.5 rounded-full bg-[#b88524] hover:bg-[#ffffff] text-[#ffffff] hover:text-white border border-[#ffffff]/20 text-[11px] font-medium transition-colors cursor-pointer shadow-sm"
                    style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Message Form -> Opens WhatsApp */}
            <form
              onSubmit={handleSend}
              className="p-2.5 bg-[#b88524] border-t border-[#ffffff]/25 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message for WhatsApp..."
                className="flex-1 px-3 py-2 rounded-full bg-[#cd9932] border border-[#ffffff]/15 text-xs text-[#ffffff] placeholder:text-[#ffffff]/50 focus:outline-none focus:border-[#ffffff]"
                style={{ fontFamily: "var(--font-manrope), sans-serif" }}
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer flex-shrink-0"
                aria-label="Send message on WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Logo Button (Media Responsive) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_30px_rgba(37,211,102,0.55)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
        aria-label={isOpen ? "Close WhatsApp AI Assistant" : "Open WhatsApp AI Assistant"}
      >
        {isOpen ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        ) : (
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-6 h-6 sm:w-7 sm:h-7"
            aria-hidden="true"
          >
            <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.35.613 4.644 1.778 6.666L2.667 29.333l6.835-1.744a13.28 13.28 0 0 0 6.502 1.691h.005c7.362 0 13.324-5.973 13.324-13.334 0-3.562-1.387-6.912-3.905-9.431a13.24 13.24 0 0 0-9.424-3.848zm7.763 18.89c-.325.915-1.897 1.751-2.625 1.859-.671.099-1.521.141-2.456-.156-.566-.18-1.292-.419-2.223-.821-3.913-1.69-6.469-5.635-6.664-5.896-.195-.261-1.592-2.12-1.592-4.044s1.007-2.869 1.365-3.26c.358-.391.781-.489 1.041-.489.261 0 .521.003.749.014.241.012.564-.091.882.673.325.783 1.106 2.707 1.204 2.903.098.195.163.424.033.685-.13.26-.195.424-.391.652-.195.228-.411.509-.586.685-.195.195-.399.407-.171.798.228.391 1.012 1.67 2.174 2.706 1.494 1.333 2.753 1.747 3.144 1.942.391.196.619.163.847-.098.228-.261.977-1.14 1.237-1.531.261-.391.521-.326.879-.195.358.13 2.279 1.075 2.67 1.27.391.196.652.294.749.457.098.163.098.945-.227 1.86z" />
          </svg>
        )}
      </button>
    </div>
  );
}
