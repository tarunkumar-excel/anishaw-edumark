"use client";

export default function WhatsAppButton() {
  const phoneNumber = "919289434068"; // country code + number
  const message = encodeURIComponent(
    "Hi! I'm interested in courses at Anishaw Edu Mark. Please share more details."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-black/30 hover:scale-110 transition-transform duration-200 animate-bounce-slow"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-8 h-8"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M16.001 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.258.591 4.45 1.713 6.376L3.2 28.8l6.59-1.685a12.74 12.74 0 0 0 6.211 1.585h.006c7.07 0 12.8-5.73 12.8-12.8s-5.73-12.8-12.806-12.8Zm0 23.36h-.005a10.55 10.55 0 0 1-5.378-1.474l-.386-.229-4.198 1.074 1.121-4.094-.252-.42a10.56 10.56 0 0 1-1.622-5.617c0-5.836 4.75-10.586 10.726-10.586 2.863 0 5.553 1.116 7.578 3.143a10.66 10.66 0 0 1 3.143 7.583c0 5.836-4.75 10.62-10.727 10.62Zm5.84-7.948c-.32-.16-1.892-.934-2.186-1.04-.293-.107-.507-.16-.72.16-.214.32-.827 1.04-1.014 1.254-.187.214-.374.24-.694.08-.32-.16-1.349-.497-2.57-1.586-.95-.847-1.592-1.893-1.778-2.213-.187-.32-.02-.494.14-.654.144-.143.32-.374.48-.56.16-.187.214-.32.32-.534.107-.214.053-.4-.027-.56-.08-.16-.72-1.736-.987-2.378-.26-.625-.524-.54-.72-.55l-.613-.011c-.214 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.669 0 1.574 1.147 3.094 1.307 3.308.16.214 2.258 3.449 5.47 4.835.764.33 1.36.527 1.825.674.766.244 1.464.21 2.016.127.615-.092 1.892-.774 2.16-1.52.267-.746.267-1.386.187-1.52-.08-.134-.293-.214-.613-.374Z" />
      </svg>
    </a>
  );
}
