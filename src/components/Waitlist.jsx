import React, { useState } from 'react';

const Waitlist = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would integrate with your backend or email service
        setStatus('Thanks for joining!');
        setEmail('');
    };

    return (
        <section id="waitlist" className="py-24 px-6 bg-[#bd216d]">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-6xl text-white font-neue-plak mb-6 tracking-tight">
                    It's written. <span className="text-[#f56131]">Are you ready?</span>
                </h2>

                <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
                    Join the waitlist. We'll reach out when it's your turn — the way Maktoob does everything. Intentionally.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row justify-center gap-4 max-w-md mx-auto mb-10 text-center">
                    <input
                        type="email"
                        placeholder="Your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 bg-white border border-transparent rounded-full px-8 py-4 text-ink placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f56131] transition-all"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-[#f56131] text-white font-bold uppercase tracking-wide px-10 py-4 rounded-full hover:bg-[#d44d22] transition-colors duration-300 shadow-lg whitespace-nowrap"
                    >
                        I'm ready
                    </button>
                </form>

                {status && (
                    <p className="text-white font-bold mb-6">{status}</p>
                )}

                <p className="text-sm text-white/70 italic font-neue-plak">
                    No spam. No selling your email. We're not like those other apps, remember?
                </p>
            </div>
        </section>
    );
};

export default Waitlist;
