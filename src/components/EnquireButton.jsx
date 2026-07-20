import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const EnquireButton = () => {
  const [mounted, setMounted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <motion.div
      drag="y"
      dragConstraints={{ top: -250, bottom: 250 }}
      dragElastic={0.1}
      dragMomentum={false}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => {
        // Small delay to prevent click firing immediately after drag
        setTimeout(() => setIsDragging(false), 150);
      }}
      className="fixed right-0 top-[65%] z-[45] flex items-center"
      style={{ touchAction: "none" }}
    >
      <div 
        className="relative flex items-center justify-center cursor-pointer"
        style={{ width: '0px' }} // Wrapper with 0 width to hug the right edge
      >
        <button
          type="button"
          aria-label="Enquire Now"
          className="
            bg-blue-600 hover:bg-blue-700 text-white
            px-5 py-2.5
            rounded-t-xl
            font-bold tracking-wide
            shadow-lg
            transition-colors duration-200
            whitespace-nowrap
            flex items-center justify-center
          "
          style={{ 
            transform: 'rotate(-90deg)',
            transformOrigin: 'bottom right',
            position: 'absolute',
            right: 0,
            bottom: 0,
            marginRight: '-1px'
          }}
          onClick={(e) => {
            if (!isDragging) {
              navigate("/contact");
            }
          }}
        >
          Enquire Now
        </button>
      </div>
    </motion.div>,
    document.body
  );
};

export default EnquireButton;