import React, { useEffect, useRef, useState } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import gsap from 'gsap';
import clsx from 'clsx';
import { useForm as useHookForm } from "react-hook-form";

const PopupForm = ({ isOpen, onClose }) => {
    const modalRef = useRef(null);
    const overlayRef = useRef(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useHookForm();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
            gsap.fromTo(modalRef.current, { opacity: 0, scale: 0.95, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.4, delay: 0.1 });
        } else { document.body.style.overflow = 'unset'; }
        if (isOpen && isSuccess) { setIsSuccess(false); reset(); }
    }, [isOpen, isSuccess, reset]);

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        await new Promise(r => setTimeout(r, 1500));
        setIsSubmitting(false);
        setIsSuccess(true);
        setTimeout(() => onClose(), 3000);
    };

    if (!isOpen) return null;

    const ic = (err) => clsx("w-full px-4 py-3 rounded-xl bg-slate-50 border focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]/30 transition-colors", err ? 'border-red-400' : 'border-slate-200');

    return (
        <div ref={overlayRef} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto pt-20 pb-20" onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}>
            <div ref={modalRef} className="bg-white rounded-3xl w-full max-w-[550px] shadow-2xl overflow-hidden relative" role="dialog" aria-modal="true">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#DC2626]"></div>
                <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full p-2 transition-colors" aria-label="Close"><X size={20} /></button>

                <div className="p-8 md:p-10">
                    {isSuccess ? (
                        <div className="flex flex-col items-center text-center py-10 space-y-4">
                            <div className="w-20 h-20 bg-red-50 text-[#DC2626] rounded-full flex items-center justify-center mb-4"><CheckCircle size={40} /></div>
                            <h3 className="text-3xl font-heading font-extrabold text-slate-900">Request Received!</h3>
                            <p className="text-slate-600">We'll contact you within 24 hours with your free quote.</p>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-3xl font-heading font-extrabold text-slate-900 mb-2">Reserve Equipment</h2>
                            <p className="text-slate-500 mb-8">Fill out the form and we'll confirm within 24 hours.</p>
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div><label className="block text-sm font-bold text-slate-700 mb-1.5">First Name</label><input {...register("firstName", { required: true })} className={ic(errors.firstName)} placeholder="John" /></div>
                                    <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Last Name</label><input {...register("lastName", { required: true })} className={ic(errors.lastName)} placeholder="Doe" /></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Phone</label><input type="tel" {...register("phone", { required: true })} className={ic(errors.phone)} placeholder="(555) 555-5555" /></div>
                                    <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Email</label><input type="email" {...register("email", { required: true })} className={ic(errors.email)} placeholder="john@example.com" /></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Location</label><input {...register("location", { required: true })} className={ic(errors.location)} placeholder="Belleville, MI" /></div>
                                    <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Service</label>
                                        <select {...register("service", { required: true })} className={ic(errors.service) + " appearance-none"} defaultValue="">
                                            <option value="" disabled>Select...</option>
                                            <option value="dumpster">Dumpster</option>
                                            <option value="trailer">Trailer</option>
                                            <option value="heavy">Heavy Equipment</option>
                                            <option value="tools">Tools</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div><label className="block text-sm font-bold text-slate-700 mb-1.5">Details (Optional)</label><textarea {...register("message")} rows={3} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]/30 resize-none" placeholder="Tell us what you need..." /></div>
                                <button type="submit" disabled={isSubmitting} className="w-full bg-[#DC2626] text-white py-4 rounded-xl font-bold tracking-wide hover:bg-[#B91C1C] transition-colors flex justify-center items-center shadow-lg shadow-red-900/20">
                                    {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : "RESERVE NOW"}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PopupForm;
